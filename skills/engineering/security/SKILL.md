---
name: security
description: Think like an attacker. Use when handling login, permissions, secrets, uploads, payments, personal data, or auditing for holes.
license: MIT
---

# Security

Work **lazy** (the smallest thing that fully does the job), **prove** it, reply **terse**. Full rules: `pramana`, `terse`.

Work on systems the user owns or may test. Report a hole privately, with the smallest proof that shows it.

## Ladder

1. **Don't have it.** Data not collected, a feature not exposed, a permission not granted cannot leak.
2. **The platform's defence**, switched on: framework escaping, managed login, default-deny rules.
3. **A maintained, standard library.**
4. **Your own check**, at one choke point every path goes through.
5. Your own cryptography is not a rung.

## Threat model, one page

1. **Draw** the data flow and mark every line where trust changes.
2. **At each line ask:** can someone pretend, tamper, deny it, read it, jam it, or gain power?
3. **Rank** by harm times ease. For each of the top five: the control, where it sits in the code, the test that proves it.

## Audit, in this order

Work through [OWASP Top 10:2025](https://top10.owasp.org/2025/), access control first, since it tops the list:

1. **Access:** change an id, a tenant, a role, a method. Try each endpoint logged out and as the wrong user.
2. **Configuration:** debug on, open buckets, default passwords, loose CORS, missing headers.
3. **Supply chain:** known holes, unpinned or abandoned packages, install scripts, CI permissions.
4. **Secrets and crypto:** in code, history, logs, client bundles. Data in transit and at rest.
5. **Injection:** follow each input to queries, shell, HTML, paths, URLs the server fetches, and prompts.
6. **Design:** limits on guessing, spending and sending. What does a bored teenager with a script do?
7. **Failure:** an error that lets people in, leaks detail, or goes unlogged.

Login, sessions or passwords: `references/login.md`. Anything with a model or agent in it: `references/ai-systems.md`.

**Done when** each trust line has a control and a test, or a named, accepted risk.

## Never cut

Server-side permission checks. Logging of security events without the secrets in them. A leaked key gets rotated, deleting it is not enough. Personal data has a purpose, an owner and a deletion date; which law applies is a question for a lawyer.

## Report

Findings by harm: how it is exploited in one sentence, proof, smallest fix, how to confirm. Then what you did not test.
