# Runtime Boundaries

Use for runtime, environment, deployment, secrets, networking, and external
data boundaries.

## Determine context first

Identify:
- runtime
- build system
- deployment target
- client/server boundary
- trusted/untrusted inputs
- existing repository conventions

Do not impose deployment rules from one environment onto another.

## Secrets

Never expose server credentials to browser bundles or public artifacts.

Treat environment-variable prefixes intended for client exposure according
to the framework's documented behavior.

Prefer server-side mediation for privileged APIs.

## Inputs

Validate at trust boundaries:
- HTTP input
- files
- environment/config
- third-party responses
- database records from weaker schemas
- user-generated content

Do not duplicate equivalent validation across every internal layer.

## Network binding

Choose host binding from deployment requirements.

Container/cloud workloads may require wildcard binding.
Local development may intentionally bind to loopback.

Never change exposure from loopback to wildcard without a reason.

## Build

Use the project's real build/start contract.

Do not invent a build script merely to satisfy a generic rule.
Add one only when the chosen toolchain or deployment requires it.

## Errors

Never silently discard failures that affect correctness, security,
data integrity, or user recovery.

Log only information useful for diagnosis.
Do not leak credentials, tokens, or sensitive payloads.

## Types

Do not bypass type safety without a documented reason.

At untrusted boundaries, prefer `unknown` plus validation/narrowing over
unchecked casts.

Use the project's existing validation mechanism before adding another one.

## Admin surfaces

Keep privileged operations behind appropriate authentication and
authorization.

Do not expose debug or secret-management controls on public product surfaces.
