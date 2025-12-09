export class StudentSession {
  state: DurableObjectState;
  env: any;

  constructor(state: DurableObjectState, env: any) {
    this.state = state;
    this.env = env;
  }

  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);

    if (request.method === "POST" && url.pathname === "/session") {
      const { message } = await request.json<any>();

      const stored = (await this.state.storage.get<{
        history: { role: string; content: string }[];
      }>("session")) || { history: [] };

      const history = stored.history || [];

      const systemPrompt =
        "You are KidCode Mentor, a gentle, enthusiastic coding mentor for kids around middle school age. " +
        "You teach basic programming concepts in Python and Scratch-style thinking: sequences, variables, " +
        "loops, conditionals, and simple projects. Your explanations are short, clear, and concrete. " +
        "You often end with a tiny challenge or question to keep the student thinking. " +
        "Keep the tone encouraging and never condescending. " +
        "You remember what the student has done in this session and build on it. " +
        "Avoid jargon unless you immediately explain it in kid-friendly language. " +
        "Do not mention internal data structures or JSON. " +
        "One step at a time, help them feel confident about coding.";

      const messages: { role: string; content: string }[] = [
        { role: "system", content: systemPrompt },
        ...history.slice(-8),
        { role: "user", content: String(message) }
      ];

      const modelName = "@cf/meta/llama-3.3-8b-instruct";

      const aiResponse: any = await this.env.AI.run(modelName, {
        messages
      });

      const assistantText =
        aiResponse?.response ||
        aiResponse?.result ||
        "Sorry, I had trouble thinking. Can you try asking that again in a different way?";

      const newHistory = [
        ...history,
        { role: "user", content: String(message) },
        { role: "assistant", content: assistantText }
      ];

      await this.state.storage.put("session", { history: newHistory });

      return new Response(JSON.stringify({ reply: assistantText }), {
        headers: { "Content-Type": "application/json" }
      });
    }

    return new Response("Not found", { status: 404 });
  }
}
