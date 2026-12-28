# HTTP API contracts

The contract is a promise to code you cannot see.

- **Follow the API that exists:** its naming, paging, errors and version scheme win over anything below.
- **Resources are nouns, methods mean what they say.** `GET` changes nothing. `PUT` and `DELETE` are safe to repeat.
- **Status codes:** 400 malformed, 401 who are you, 403 not allowed, 404 absent (also when existence is a secret), 409 conflict, 422 understood but invalid, 429 slow down with `Retry-After`, 5xx our fault.
- **Errors** as `application/problem+json` ([RFC 9457](https://www.rfc-editor.org/rfc/rfc9457.html)): a stable `type` for code, a `detail` for people, a request id. Stack traces stay home.
- **Repeatable writes:** accept an `Idempotency-Key`, store it with the result, return the same answer for the same key, refuse the same key with a different body. The header is still an IETF draft (checked December 2026), so document your own behaviour.
- **Lists** are always paged, with a maximum. Prefer a cursor over an offset when rows are added while people page.
- **Time** in UTC with offset (RFC 3339). **Money** as integer minor units plus currency. **Ids** as strings.
- **Changing it:** adding an optional field is safe. Removing, renaming, tightening or changing meaning breaks someone. Add the new, move callers, watch usage reach zero, then remove.
- **Describe it** in OpenAPI or the project's schema language, and check the running code against it in CI.
