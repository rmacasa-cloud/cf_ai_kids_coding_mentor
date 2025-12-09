# KidCode Mentor (`cf_ai_kids_coding_mentor`)

KidCode Mentor is a small AI-powered coding mentor for younger learners, built on Cloudflare Workers, Durable Objects, and Workers AI.

A student can chat with the mentor about basic programming ideas (Python or Scratch-style logic). The mentor remembers what has already been discussed in this browser session and builds on it step by step with short explanations and small practice challenges.

This project is designed to show:

- Use of a Large Language Model through Workers AI
- A workflow that routes chat messages through a Durable Object for per-session state
- A simple web front end for chat input
- Memory across turns, stored in Durable Object storage

## How it works

The main Worker:

- Serves a small chat interface from `public/index.html`
- Exposes a `/api/chat` endpoint for messages

For each session, the Worker:

- Routes chat requests to a `StudentSession` Durable Object keyed by a `sessionId`
- Loads the recent history from storage
- Calls Workers AI with a system prompt that describes the KidCode Mentor persona
- Stores the updated conversation history and returns the mentor’s reply as JSON

## Running locally

You need Node.js and Wrangler.

1. Install dependencies:

```bash
npm install
```

2. Log in to Cloudflare and configure Workers AI and Durable Objects as needed.

3. Start the dev server:

```bash
npx wrangler dev
```

4. Open the local URL that Wrangler prints and try chatting with the mentor.

## Deploying

```bash
npx wrangler deploy
```

Make sure that:

- The `[ai]` binding in `wrangler.toml` matches the AI binding in your Cloudflare account.
- The `modelName` in `StudentSession.ts` is set to a valid Workers AI model id from the Cloudflare documentation.
