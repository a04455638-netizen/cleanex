-- 0009_functions_and_triggers.sql
-- Private SECURITY DEFINER authorization helpers, atomic order numbering, and audit triggers.

CREATE OR REPLACE FUNCTION cleanix_internal.is_platform_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = pg_catalog, public, cleanix_internal
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.platform_admins pa
    WHERE pa.user_id = auth.uid()
  );
$$;

CREATE OR REPLACE FUNCTION cleanix_internal.has_company_role(
  p_company_id uuid,
  p_roles public.company_role[]
)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = pg_catalog, public, cleanix_internal
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.company_memberships cm
    WHERE cm.company_id = p_company_id
      AND cm.user_id = auth.uid()
      AND cm.status = 'active'
      AND cm.role = ANY(p_roles)
  );
$$;

-- Atomic, concurrency-safe order number generator
CREATE OR REPLACE FUNCTION cleanix_internal.next_order_number(p_company_id uuid)
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = pg_catalog, public, cleanix_internal
AS $$
DECLARE
  v_seq bigint;
  v_prefix text;
BEGIN
  INSERT INTO public.company_order_counters (company_id, last_number)
  VALUES (p_company_id, 1)
  ON CONFLICT (company_id)
  DO UPDATE SET last_number = public.company_order_counters.last_number + 1
  RETURNING last_number INTO v_seq;

  SELECT COALESCE(cs.order_prefix, 'CL')
  INTO v_prefix
  FROM public.company_settings cs
  WHERE cs.company_id = p_company_id;

  RETURN COALESCE(v_prefix, 'CL') || '-' || lpad(v_seq::text, 5, '0');
END;
$$;

-- Automatically record order status transitions
CREATE OR REPLACE FUNCTION cleanix_internal.log_order_status_change()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = pg_catalog, public, cleanix_internal
AS $$
BEGIN
  IF TG_OP = 'INSERT' OR (TG_OP = 'UPDATE' AND OLD.status IS DISTINCT FROM NEW.status) THEN
    INSERT INTO public.order_status_history (
      company_id, order_id, previous_status, new_status, changed_by
    ) VALUES (
      NEW.company_id,
      NEW.id,
      CASE WHEN TG_OP = 'UPDATE' THEN OLD.status ELSE NULL END,
      NEW.status,
      auth.uid()
    );
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_orders_status_history
  AFTER INSERT OR UPDATE OF status ON public.orders
  FOR EACH ROW EXECUTE FUNCTION cleanix_internal.log_order_status_change();

REVOKE ALL ON FUNCTION cleanix_internal.is_platform_admin() FROM PUBLIC;
REVOKE ALL ON FUNCTION cleanix_internal.has_company_role(uuid, public.company_role[]) FROM PUBLIC;
REVOKE ALL ON FUNCTION cleanix_internal.next_order_number(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION cleanix_internal.is_platform_admin() TO authenticated;
GRANT EXECUTE ON FUNCTION cleanix_internal.has_company_role(uuid, public.company_role[]) TO authenticated;
