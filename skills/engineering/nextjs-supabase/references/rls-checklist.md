# RLS checklist

Use for every new or changed table in an exposed schema (usually `public`).

## Enable

```sql
alter table public.items enable row level security;
```

A table with RLS on and no policy denies everything. That is the safe start.

## One policy per operation

```sql
create policy "owners read their items"
  on public.items for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "owners insert their items"
  on public.items for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "owners update their items"
  on public.items for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "owners delete their items"
  on public.items for delete
  to authenticated
  using ((select auth.uid()) = user_id);
```

- `using` filters rows that exist; `with check` validates rows being
  written. Updates need both, or a user can move a row to someone else.
- Wrap `auth.uid()` in `(select ...)` so Postgres evaluates it once per
  query instead of once per row.
- Name the role with `to authenticated` or `to anon`; do not leave it open.
- Index the columns the policy filters on (`user_id` above).

## Shared data

- Membership tables (team members, friends) are the usual join in policies.
  Keep that lookup in a `security definer` function with a fixed
  `search_path`, and make sure the function itself cannot be abused.
- Never trust a column the client can write (like `role` or `is_admin`)
  inside a policy, unless a policy stops the client from writing it.

## Storage

Storage buckets have their own policies on `storage.objects`. Check them
too, and keep private buckets private.

## Test

For each policy, run the query three ways and record the result:

1. as `anon` (no session): expect no rows or a denial
2. as the owner: expect access
3. as another signed-in user: expect no rows or a denial

Use the Supabase SQL editor with role switching, `supabase test db` with
pgTAP, or two real test accounts. A policy that was not tested this way is
NOT VERIFIED.
