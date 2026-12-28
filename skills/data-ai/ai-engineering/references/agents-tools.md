# Agents, tools, MCP

## Context

The window is a budget. Give the smallest set of high-value text that lets the model act. Pass paths and ids, let it fetch. Clear old tool output. Near the limit, summarize decisions, open problems and state, then continue fresh. Send noisy digging to a helper that returns a short summary. More in Anthropic's [context engineering guide](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents).

## Tools

- One tool per job a person would name. If you cannot say which of two to use, neither can the model.
- Name and description say when to use it, with an example. Parameters are typed, few and hard to misuse (absolute path, enum).
- Return what the next step needs: readable names over raw ids, paged, with a size cap.
- An error says what went wrong and what to try.
- Reads are free. Writes are repeat-safe and show what will change. Permissions are checked in code.

## Loop

Goal, stop conditions, limits on steps, time and money. Ground truth after each action: a test result, a page, a file. Checkpoints before anything irreversible. A plan file for long work.

## MCP servers

Build against the current [specification](https://modelcontextprotocol.io/specification/2026-07-28/changelog). The 2026-07-28 revision changed a lot: requests are stateless, the `initialize` handshake and sessions are gone, `server/discover` is required, and Roots, Sampling and Logging are deprecated. Check what your SDK and your users' clients support first. Return tools in a stable order. Test with the official inspector, then with a real client on tasks that need several calls.
