---
name: nextjs-supabase
description: >-
  Build and review Next.js App Router apps backed by Supabase with safe
  defaults: server-first rendering, auth checked on the server, Row Level
  Security on every table, typed queries and versioned migrations. Use when
  working in a Next.js plus Supabase codebase on pages, server actions, route
  handlers, auth, database schema, RLS policies or caching.
license: MIT
compatibility: Assumes Next.js App Router and the @supabase/ssr package.
---

# Next.js + Supabase

Security lives in the database and on the server. The client is untrusted.

## First, check versions

Read `package.json` for `next`, `react`, `@supabase/supabase-js` and
`@supabase/ssr`. APIs move between majors: confirm against the installed
version's docs before using one. Example: Next.js 16 renamed the request
interceptor file from `middleware.ts` to `proxy.ts`.

## Next.js rules

- Server Components by default. Add `'use client'` only for state, effects
  or browser APIs, as low in the tree as possible.
- Secrets and server-only modules import `server-only`. Only `NEXT_PUBLIC_`
  variables reach the browser; never put a secret behind that prefix.
- Mutations go through Server Actions or Route Handlers. In each one:
  validate input on the server, check the user, then write.
- The proxy (or middleware) refreshes sessions and redirects. It is not the
  authorization layer: check auth again where the data is read or written.
- Be explicit about caching. User-specific data is never cached across
  users. After a mutation, call `revalidatePath` or `revalidateTag`.
- Every route segment that fetches data gets `loading` and `error` states.

## Supabase rules

- Create a server client per request with `@supabase/ssr` and the request
  cookies; use the browser client only in client components.
- For trust decisions on the server, use `supabase.auth.getUser()` (or
  `getClaims()`), not `getSession()`: the session cookie alone is not
  verified.
- The service role key bypasses RLS. Server only, never in client code,
  never in a `NEXT_PUBLIC_` variable, and only where RLS cannot express the
  rule.
- Enable RLS on every table in an exposed schema. Write one policy per
  operation. Details: `references/rls-checklist.md`.
- Schema changes are migration files (`supabase migration new <name>`).
  Never edit a migration that already ran; add a new one.
- Regenerate types after schema changes
  (`supabase gen types typescript --local > <types file>`) and type every
  query.
- Select only the columns you need. Add indexes for columns used in
  filters and policies.

## Done means

Type check, lint and build pass; the new RLS policies were tested as anon,
as the owner and as another user; `.env.example` lists any new keys without
values.

## Output

Lead with what changed and which checks ran. List any table without RLS or
any server path without an auth check as P0.
