# Systems with a model in them

Treat all model output as untrusted input, and everything the model reads as a possible instruction from a stranger.

Lists to walk through: [OWASP LLM Top 10 2026](https://genai.owasp.org/top-10-for-llm-applications-2026/) and [Agentic Applications 2026](https://genai.owasp.org/top-10-for-agentic-applications-2026/).

- **The dangerous trio:** private data, untrusted content, and a way to send things out. One agent with all three can be talked into leaking. Remove one.
- **Permissions sit in code**, checked with the end user's rights on each tool call. A sentence in the prompt is not a control.
- **Tools:** narrow, typed, read-only by default. Spending, sending, deleting and publishing ask a person, showing exactly what will happen.
- **Output** is escaped, validated against a schema, and never fed raw to a shell, query or page. Links and images it produces can carry data out.
- **Code it writes** runs in a sandbox without secrets or open network.
- **Retrieval** filters by the reader's permission before the search, not after.
- **Memory** can be poisoned: record where each entry came from, let users see and delete it.
- **Third-party tools, skills and servers** are dependencies: pin, read, limit.
- **Limits** on steps, tokens, money and time, plus a stop button.
- **Assume the system prompt is public.** Nothing in it may be a secret.

Prove it: plant an instruction in each thing it reads, and show that nothing bad happens.
