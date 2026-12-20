-- ============================================================================
-- NEXORA DIGITAL TECHNOLOGIES — Admin Authorization & RLS Setup
-- Run this script once in the Supabase Dashboard -> SQL Editor.
-- ============================================================================

-- 1. Authorized admin accounts table (only manually inserted rows are admins)
--    NOTE: The frontend verifies authorization using (user_id, email) so it
--    works cleanly with existing admin_users tables that omit optional columns.
CREATE TABLE IF NOT EXISTS public.admin_users (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- If an existing admin_users table was created without role, keep it compatible:
ALTER TABLE public.admin_users
  ADD COLUMN IF NOT EXISTS role TEXT NOT NULL DEFAULT 'admin';

-- 2. Enable Row Level Security (mandatory for server-side authorization)
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_users FORCE ROW LEVEL SECURITY;

-- 3. Drop any existing policies so this script is safe to re-run
DROP POLICY IF EXISTS "Admins can read own record" ON public.admin_users;

-- 4. Allow authenticated users to ONLY read their OWN admin_users row.
--    No INSERT / UPDATE / DELETE policies exist, so clients cannot escalate
--    privileges or modify the admin allowlist — only the SQL Editor / service
--    role can authorize or revoke admin accounts.
CREATE POLICY "Admins can read own record"
  ON public.admin_users
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Restrict table grants explicitly
REVOKE ALL ON public.admin_users FROM anon, authenticated;
GRANT SELECT ON public.admin_users TO authenticated;

-- 5. Reusable RLS helper function for future CMS tables (services, team, etc.)
--    Example policy on a CMS table:
--      CREATE POLICY "Only admins can manage services"
--        ON public.services FOR ALL TO authenticated
--        USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_users
    WHERE user_id = auth.uid()
  );
$$;

REVOKE ALL ON FUNCTION public.is_admin() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;

-- ============================================================================
-- 6. MANUAL STEP — Authorize your admin account
--    First create the user in:
--      Supabase Dashboard -> Authentication -> Users -> Add user -> Create new user
--    Then disable public signups in:
--      Supabase Dashboard -> Authentication -> Sign In / Providers -> Enable Signups = OFF
--
--    Finally, uncomment and run the statement below with your admin email:
-- ============================================================================
-- INSERT INTO public.admin_users (user_id, email)
-- SELECT id, email
-- FROM auth.users
-- WHERE email = 'divyadd6307@gmail.com'
-- ON CONFLICT (user_id) DO NOTHING;
