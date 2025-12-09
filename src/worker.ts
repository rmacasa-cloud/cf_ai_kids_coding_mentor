import { StudentSession } from "./StudentSession";

export interface Env {
  AI: any; // Workers AI binding
  STUDENT_SESSIONS: DurableObjectNamespace;
  ASSETS: {
    fetch: (req: Request) => Promise<Response>;
  };
}

export default {
  fetch: async (request: Request, env: Env, ctx: ExecutionContext): Promise<Response> => {
    const url = new URL(request.url);

    if (request.method === "GET" && url.pathname === "/") {
      return env.ASSETS.fetch(request);
    }

    if (request.method === "POST" && url.pathname === "/api/chat") {
      try {
        const body = await request.json();
        const sessionId = String(body.sessionId || "default");
        const message = String(body.message || "").trim();

        if (!message) {
          return new Response(JSON.stringify({ error: "Empty message" }), {
            status: 400,
            headers: { "Content-Type": "application/json" }
          });
        }

        const id = env.STUDENT_SESSIONS.idFromName(sessionId);
        const stub = env.STUDENT_SESSIONS.get(id);

        const response = await stub.fetch(
          new Request(new URL("/session", request.url).toString(), {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message })
          })
        );

        return response;
      } catch (err) {
        return new Response(JSON.stringify({ error: "Bad request" }), {
          status: 400,
          headers: { "Content-Type": "application/json" }
        });
      }
    }

    return new Response("Not found", { status: 404 });
  },

  StudentSession
};
