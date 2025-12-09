# PROMPTS

This file lists example prompts that were used when interacting with AI tools during the design and implementation of this project, as required by the Cloudflare AI assignment.

Prompt 1
"Design a Cloudflare Workers project that acts as a kids coding mentor. It should use a Durable Object for per-session memory, a Workers AI LLM for responses, and a simple browser chat UI. Outline the main components and data flow."

Prompt 2
"Show how a Durable Object in TypeScript can load a short message history from storage, add a system prompt and a new user message, call Workers AI with a chat-style API, store the updated history, and return the assistant's reply as JSON."

Prompt 3
"Create a small HTML and JavaScript chat interface that sends POST requests to '/api/chat' with a session id stored in localStorage and renders messages from the user and from the mentor."
