-- 0015_onboarding_rls.sql
-- Allow authenticated users to complete self-service company onboarding safely.

CREATE POLICY profiles_insert_own ON public.profiles
  FOR INSERT TO authenticated WITH CHECK (id = auth.uid());

CREATE POLICY companies_insert_authenticated ON public.companies
  FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY memberships_insert_owner_onboarding ON public.company_memberships
  FOR INSERT TO authenticated
  WITH CHECK (
    user_id = auth.uid()
    AND role = 'company_owner'
    AND NOT EXISTS (
      SELECT 1 FROM public.company_memberships existing
      WHERE existing.company_id = company_memberships.company_id
    )
  );

CREATE POLICY company_settings_insert_owner ON public.company_settings
  FOR INSERT TO authenticated
  WITH CHECK (
    cleanix_internal.has_company_role(company_id, ARRAY['company_owner']::public.company_role[])
  );

CREATE POLICY branches_insert_owner ON public.branches
  FOR INSERT TO authenticated
  WITH CHECK (
    cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager']::public.company_role[])
  );
