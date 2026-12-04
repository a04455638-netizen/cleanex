-- 0015_onboarding_rls.sql
-- Secure transactional company onboarding RPC (replaces self-service membership INSERT).

CREATE POLICY profiles_insert_own ON public.profiles
  FOR INSERT TO authenticated WITH CHECK (id = auth.uid());

CREATE OR REPLACE FUNCTION public.create_company_onboarding(
  p_company_name text,
  p_phone text,
  p_email text DEFAULT NULL,
  p_city text DEFAULT 'Toshkent',
  p_address text DEFAULT NULL,
  p_language text DEFAULT 'uz',
  p_order_prefix text DEFAULT 'CL'
)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = pg_catalog, public, cleanix_internal
AS $$
DECLARE
  v_user_id uuid := auth.uid();
  v_company_id uuid;
  v_slug text;
  v_full_address text;
BEGIN
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Not authenticated';
  END IF;

  v_slug := lower(regexp_replace(coalesce(p_company_name, 'company'), '[^a-zA-Z0-9]+', '-', 'g'));
  v_slug := trim(both '-' from v_slug);
  IF v_slug = '' THEN
    v_slug := 'company';
  END IF;
  v_slug := v_slug || '-' || substr(gen_random_uuid()::text, 1, 8);

  v_full_address := CASE
    WHEN p_address IS NOT NULL AND length(trim(p_address)) > 0
      THEN trim(p_city) || ', ' || trim(p_address)
    ELSE trim(p_city)
  END;

  INSERT INTO public.profiles (id, full_name, phone, preferred_language)
  VALUES (v_user_id, coalesce(p_company_name, 'Foydalanuvchi'), p_phone, coalesce(p_language, 'uz'))
  ON CONFLICT (id) DO UPDATE SET
    phone = COALESCE(EXCLUDED.phone, public.profiles.phone),
    preferred_language = EXCLUDED.preferred_language;

  INSERT INTO public.companies (name, slug, phone, email, address, timezone, currency, status)
  VALUES (trim(p_company_name), v_slug, p_phone, NULLIF(trim(coalesce(p_email, '')), ''), v_full_address, 'Asia/Tashkent', 'UZS', 'active')
  RETURNING id INTO v_company_id;

  INSERT INTO public.company_memberships (company_id, user_id, role, status)
  VALUES (v_company_id, v_user_id, 'company_owner', 'active');

  INSERT INTO public.company_settings (company_id, order_prefix, default_currency, timezone)
  VALUES (v_company_id, upper(coalesce(NULLIF(trim(p_order_prefix), ''), 'CL')), 'UZS', 'Asia/Tashkent');

  INSERT INTO public.branches (company_id, name, address, phone, is_active)
  VALUES (v_company_id, 'Asosiy filial', trim(p_city), p_phone, true);

  RETURN v_company_id;
END;
$$;

REVOKE ALL ON FUNCTION public.create_company_onboarding(text, text, text, text, text, text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.create_company_onboarding(text, text, text, text, text, text, text) TO authenticated;
