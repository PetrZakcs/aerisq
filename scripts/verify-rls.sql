-- Run this in the Supabase SQL Editor after any migration that touches RLS policies (new table,
-- new role, new column that should/shouldn't be client-visible). Paste as-is -- no markdown fences,
-- Supabase's editor chokes on them.
--
-- What to look for:
--   1. Every table that holds client-owned or staff-managed data should have a
--      staff_full_access_<table> row below (admin/editor full access) -- a table with none means
--      nobody but the service_role key can touch it, or worse, it's wide open (RLS not enabled at
--      all, which this query can't detect -- see the second query below for that).
--   2. Tables the client portal reads should have a client_read_own_<table> row.
--   3. sales_% rows should exist only on audit_requests/clients/rep_rewards (the sales role's
--      narrow, row-scoped access) -- if you see sales_% anywhere else, that's a bug, not a feature.
--   4. Compare the full list against SETUP.md's running changelog -- anything listed there but
--      missing here means a migration wasn't actually run; anything here but not in SETUP.md means
--      an undocumented policy exists somewhere and needs write-up.

select tablename, policyname, cmd
from pg_policies
where policyname like 'staff_full_access_%'
   or policyname like 'sales_%'
   or policyname like 'self_read_%'
   or policyname like 'client_read_own_%'
order by tablename, policyname;

-- Second check: every table below should have rowsecurity = true. A table with RLS disabled is
-- readable/writable by *any* holder of the anon key, full stop -- this is the check that would
-- have caught the original team_members gap immediately instead of by accident.
select relname as table_name, relrowsecurity as rls_enabled
from pg_class
where relnamespace = 'public'::regnamespace
  and relkind = 'r'
order by relrowsecurity asc, relname;
