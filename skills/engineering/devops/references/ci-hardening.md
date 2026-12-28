# Hardening CI

A pipeline holds your keys and runs strangers' code. Rules below follow [GitHub's secure use reference](https://docs.github.com/en/actions/reference/security/secure-use) (checked December 2026); other CI systems have equivalents.

- **Token:** read-only by default at the top, raised per job where needed.
- **Third-party steps:** pinned to a full commit SHA from the original repository, or to a workflow lockfile where the platform offers one. A bot proposes updates.
- **Untrusted text** (titles, branch names, bodies) reaches a script through an environment variable, never pasted into the script.
- **Forks:** code from a fork never runs with secrets. `pull_request_target` never checks out the fork's code.
- **Cloud access:** OIDC with a role limited to this repo and branch. No stored cloud keys.
- **Production:** a protected environment with an approver.
- **Dependencies:** lockfile install, install scripts off where possible, a few days' delay before adopting brand-new versions, alerts on known holes.
- **Provenance:** sign what you publish and record how it was built ([SLSA](https://slsa.dev/spec/v1.2/)). Consumers can then check it.
- **Self-hosted runners:** fresh for each job, never on public repos.

A leaked secret is rotated first and removed from history second.
