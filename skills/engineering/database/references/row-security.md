# Access rules per row

For tenant data, or any table a client can reach. Rules live next to the data so a forgotten check in the app cannot leak a row.

## Choose

1. **App-level scoping**, when only your server connects: one function adds the tenant filter to every query, and nothing bypasses it.
2. **Row level security**, when clients or many services connect.
3. **Separate schema or database per tenant**, when contracts or law demand it.

## With row level security (Postgres)

```sql
alter table items enable row level security;

create policy "owners update their items" on items
  for update to app_user
  using (owner_id = (select current_user_id()))
  with check (owner_id = (select current_user_id()));
```

`current_user_id()` stands for however your platform exposes the caller.

- On with no policy means nobody gets in. That is the safe start.
- One policy per operation, each naming its role.
- `using` filters rows that exist, `with check` judges rows being written. An update needs both, or a user can hand a row to someone else.
- Wrap the caller lookup in `(select ...)` so it runs once per query. Index every column a policy filters on.
- Owners and superusers skip policies unless you say `force`. Your app must not connect as one.
- Policies never rely on a column the client can write, such as `role`.
- A shared lookup (team membership) goes in a `security definer` function with a fixed `search_path`.
- File storage and realtime channels have their own rules. Check them too.

## Prove it

Run each operation as nobody, as the owner, and as another signed-in user. Record the three results. A policy without this test is `NOT VERIFIED`.
