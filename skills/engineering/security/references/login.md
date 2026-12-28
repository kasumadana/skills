# Login, sessions, recovery

Use a proven identity provider or framework module. When you must decide the rules, [NIST SP 800-63B-4](https://pages.nist.gov/800-63-4/sp800-63b.html) (2025) says:

- **Offer a phishing-resistant way in**, such as passkeys. Text-message codes are the weak fallback.
- **Passwords:** at least 15 characters when it is the only factor, at least 8 with a second one. Allow 64 or more, all characters, paste and password managers.
- **Check new passwords** against known-breached and obvious ones.
- **Leave out** composition rules, scheduled expiry, hints and security questions. Force a change only on evidence of a leak.

Also:

- Hash with a slow, salted, memory-hard function from a maintained library (Argon2id, scrypt).
- Same answer and same timing for "no such user" and "wrong password". Limit attempts per account and per source.
- Session id: random, new after login, `HttpOnly`, `Secure`, `SameSite`, with a server-side end. Log out means revoked.
- Changing email, password, payout or second factor asks for a fresh login and notifies the old address.
- **Recovery is a login.** Single-use, short-lived, hashed at rest, and as strong as the front door.
- Signing in with another provider: authorization code with PKCE, exact redirect match, check `state`, issuer and audience ([RFC 9700](https://www.rfc-editor.org/rfc/rfc9700.html)).
