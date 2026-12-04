BEGIN;

-- ============================================================================
-- SOURCE: 0001_core_types_and_extensions.sql
-- ============================================================================
-- 0001_core_types_and_extensions.sql
-- Core extensions, private internal schema, enums, and shared trigger helpers.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Private schema for SECURITY DEFINER helpers (never exposed via PostgREST)
CREATE SCHEMA IF NOT EXISTS cleanix_internal;
REVOKE ALL ON SCHEMA cleanix_internal FROM PUBLIC;

-- Enums
DO $$ BEGIN
  CREATE TYPE public.company_role AS ENUM (
    'company_owner',
    'manager',
    'operator',
    'cleaning_employee',
    'courier',
    'customer'
  );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE public.membership_status AS ENUM ('active', 'invited', 'suspended');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE public.pricing_unit AS ENUM ('sqm', 'linear_m', 'kg', 'item', 'fixed', 'hour');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE public.order_status AS ENUM (
    'new',
    'confirmed',
    'pickup_scheduled',
    'picked_up',
    'received',
    'cleaning',
    'quality_check',
    'ready',
    'out_for_delivery',
    'delivered',
    'cancelled'
  );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE public.payment_status AS ENUM ('unpaid', 'partial', 'paid', 'refunded');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE public.payment_method AS ENUM ('cash', 'card', 'bank_transfer', 'click', 'payme', 'other');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE public.delivery_type AS ENUM ('pickup', 'delivery');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE public.delivery_status AS ENUM ('pending', 'assigned', 'in_transit', 'completed', 'failed');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE public.subscription_status AS ENUM ('trial', 'active', 'past_due', 'cancelled', 'expired');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- Shared updated_at trigger function
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;


-- ============================================================================
-- SOURCE: 0002_companies_and_memberships.sql
-- ============================================================================
-- 0002_companies_and_memberships.sql
-- Profiles, platform admins, companies, memberships, settings, and branches.

CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL,
  phone text,
  avatar_url text,
  preferred_language text NOT NULL DEFAULT 'uz' CHECK (preferred_language IN ('uz', 'ru')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Platform super administrators kept strictly separate from company memberships
CREATE TABLE IF NOT EXISTS public.platform_admins (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.companies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text NOT NULL UNIQUE,
  phone text,
  email text,
  address text,
  logo_url text,
  timezone text NOT NULL DEFAULT 'Asia/Tashkent',
  currency text NOT NULL DEFAULT 'UZS',
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'suspended', 'archived')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.company_memberships (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.company_role NOT NULL,
  status public.membership_status NOT NULL DEFAULT 'active',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (company_id, user_id)
);

CREATE TABLE IF NOT EXISTS public.company_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL UNIQUE REFERENCES public.companies(id) ON DELETE CASCADE,
  order_prefix text NOT NULL DEFAULT 'CL',
  default_currency text NOT NULL DEFAULT 'UZS',
  timezone text NOT NULL DEFAULT 'Asia/Tashkent',
  business_hours jsonb NOT NULL DEFAULT '{}'::jsonb,
  notification_preferences jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.branches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  name text NOT NULL,
  address text,
  phone text,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (company_id, id)
);

CREATE TRIGGER trg_profiles_updated_at BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_companies_updated_at BEFORE UPDATE ON public.companies
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_company_memberships_updated_at BEFORE UPDATE ON public.company_memberships
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_company_settings_updated_at BEFORE UPDATE ON public.company_settings
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_branches_updated_at BEFORE UPDATE ON public.branches
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();


-- ============================================================================
-- SOURCE: 0003_customer_crm.sql
-- ============================================================================
-- 0003_customer_crm.sql
-- Customers, customer addresses, and internal CRM notes.

CREATE TABLE IF NOT EXISTS public.customers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  full_name text NOT NULL,
  phone text NOT NULL CHECK (phone ~ '^\+998[0-9]{9}$'),
  secondary_phone text CHECK (secondary_phone IS NULL OR secondary_phone ~ '^\+998[0-9]{9}$'),
  address text,
  latitude numeric(9, 6),
  longitude numeric(9, 6),
  notes text,
  customer_status text NOT NULL DEFAULT 'active' CHECK (customer_status IN ('active', 'inactive', 'blocked')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (company_id, id),
  UNIQUE (company_id, phone)
);

CREATE TABLE IF NOT EXISTS public.customer_addresses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL,
  customer_id uuid NOT NULL,
  label text NOT NULL DEFAULT 'Uy',
  address text NOT NULL,
  latitude numeric(9, 6),
  longitude numeric(9, 6),
  is_default boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  FOREIGN KEY (company_id, customer_id) REFERENCES public.customers(company_id, id) ON DELETE CASCADE
);

-- Internal CRM notes (restricted from customers and couriers via RLS)
CREATE TABLE IF NOT EXISTS public.customer_notes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL,
  customer_id uuid NOT NULL,
  author_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE RESTRICT,
  note text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  FOREIGN KEY (company_id, customer_id) REFERENCES public.customers(company_id, id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_customers_company_phone ON public.customers(company_id, phone);
CREATE INDEX IF NOT EXISTS idx_customers_company_name ON public.customers(company_id, full_name);

CREATE TRIGGER trg_customers_updated_at BEFORE UPDATE ON public.customers
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_customer_addresses_updated_at BEFORE UPDATE ON public.customer_addresses
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();


-- ============================================================================
-- SOURCE: 0004_services_and_pricing.sql
-- ============================================================================
-- 0004_services_and_pricing.sql
-- Service categories, services, and integer-UZS pricing rules.

CREATE TABLE IF NOT EXISTS public.service_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  name text NOT NULL,
  slug text NOT NULL,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (company_id, id),
  UNIQUE (company_id, slug)
);

CREATE TABLE IF NOT EXISTS public.services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  category_id uuid NOT NULL,
  name text NOT NULL,
  description text,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (company_id, id),
  FOREIGN KEY (company_id, category_id) REFERENCES public.service_categories(company_id, id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS public.service_prices (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  service_id uuid NOT NULL,
  unit public.pricing_unit NOT NULL,
  unit_price integer NOT NULL CHECK (unit_price >= 0),
  min_order_amount integer NOT NULL DEFAULT 0 CHECK (min_order_amount >= 0),
  additional_fee integer NOT NULL DEFAULT 0 CHECK (additional_fee >= 0),
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  FOREIGN KEY (company_id, service_id) REFERENCES public.services(company_id, id) ON DELETE CASCADE
);

CREATE TRIGGER trg_service_categories_updated_at BEFORE UPDATE ON public.service_categories
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_services_updated_at BEFORE UPDATE ON public.services
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_service_prices_updated_at BEFORE UPDATE ON public.service_prices
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();


-- ============================================================================
-- SOURCE: 0005_orders_and_workflow.sql
-- ============================================================================
-- 0005_orders_and_workflow.sql
-- Orders, order items, status history, and concurrency-safe order numbering.

CREATE TABLE IF NOT EXISTS public.company_order_counters (
  company_id uuid PRIMARY KEY REFERENCES public.companies(id) ON DELETE CASCADE,
  last_number bigint NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  branch_id uuid,
  customer_id uuid NOT NULL,
  order_number text NOT NULL,
  status public.order_status NOT NULL DEFAULT 'new',
  payment_status public.payment_status NOT NULL DEFAULT 'unpaid',
  subtotal integer NOT NULL DEFAULT 0 CHECK (subtotal >= 0),
  discount_amount integer NOT NULL DEFAULT 0 CHECK (discount_amount >= 0),
  delivery_fee integer NOT NULL DEFAULT 0 CHECK (delivery_fee >= 0),
  total_amount integer NOT NULL DEFAULT 0 CHECK (total_amount >= 0),
  notes text,
  pickup_address text,
  delivery_address text,
  pickup_date timestamptz,
  expected_delivery_date timestamptz,
  actual_delivery_date timestamptz,
  created_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (company_id, id),
  UNIQUE (company_id, order_number),
  FOREIGN KEY (company_id, branch_id) REFERENCES public.branches(company_id, id) ON DELETE RESTRICT,
  FOREIGN KEY (company_id, customer_id) REFERENCES public.customers(company_id, id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS public.order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL,
  order_id uuid NOT NULL,
  service_id uuid NOT NULL,
  item_name text NOT NULL,
  quantity numeric(10, 2) NOT NULL CHECK (quantity > 0),
  unit public.pricing_unit NOT NULL,
  width numeric(8, 2) CHECK (width IS NULL OR width > 0),
  height numeric(8, 2) CHECK (height IS NULL OR height > 0),
  calculated_area numeric(10, 2) CHECK (calculated_area IS NULL OR calculated_area > 0),
  unit_price integer NOT NULL CHECK (unit_price >= 0),
  total_price integer NOT NULL CHECK (total_price >= 0),
  notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (company_id, id),
  FOREIGN KEY (company_id, order_id) REFERENCES public.orders(company_id, id) ON DELETE CASCADE,
  FOREIGN KEY (company_id, service_id) REFERENCES public.services(company_id, id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS public.order_status_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL,
  order_id uuid NOT NULL,
  previous_status public.order_status,
  new_status public.order_status NOT NULL,
  changed_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  FOREIGN KEY (company_id, order_id) REFERENCES public.orders(company_id, id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_orders_company_status ON public.orders(company_id, status);
CREATE INDEX IF NOT EXISTS idx_orders_company_customer ON public.orders(company_id, customer_id);

CREATE TRIGGER trg_orders_updated_at BEFORE UPDATE ON public.orders
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_order_items_updated_at BEFORE UPDATE ON public.order_items
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();


-- ============================================================================
-- SOURCE: 0006_employees_and_logistics.sql
-- ============================================================================
-- 0006_employees_and_logistics.sql
-- Employees, employee order assignments, and courier deliveries.

CREATE TABLE IF NOT EXISTS public.employees (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  branch_id uuid,
  full_name text NOT NULL,
  job_position text NOT NULL,
  phone text NOT NULL CHECK (phone ~ '^\+998[0-9]{9}$'),
  employment_status text NOT NULL DEFAULT 'active' CHECK (employment_status IN ('active', 'on_leave', 'terminated')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (company_id, id),
  FOREIGN KEY (company_id, branch_id) REFERENCES public.branches(company_id, id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS public.employee_assignments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL,
  order_id uuid NOT NULL,
  employee_id uuid NOT NULL,
  role_in_order text NOT NULL DEFAULT 'cleaner',
  assigned_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (company_id, order_id, employee_id),
  FOREIGN KEY (company_id, order_id) REFERENCES public.orders(company_id, id) ON DELETE CASCADE,
  FOREIGN KEY (company_id, employee_id) REFERENCES public.employees(company_id, id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS public.deliveries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL,
  order_id uuid NOT NULL,
  courier_employee_id uuid,
  delivery_type public.delivery_type NOT NULL,
  address text NOT NULL,
  latitude numeric(9, 6),
  longitude numeric(9, 6),
  scheduled_at timestamptz,
  completed_at timestamptz,
  status public.delivery_status NOT NULL DEFAULT 'pending',
  notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  FOREIGN KEY (company_id, order_id) REFERENCES public.orders(company_id, id) ON DELETE CASCADE,
  FOREIGN KEY (company_id, courier_employee_id) REFERENCES public.employees(company_id, id) ON DELETE RESTRICT
);

CREATE TRIGGER trg_employees_updated_at BEFORE UPDATE ON public.employees
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_deliveries_updated_at BEFORE UPDATE ON public.deliveries
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();


-- ============================================================================
-- SOURCE: 0007_finance.sql
-- ============================================================================
-- 0007_finance.sql
-- Payments (with idempotency), expense categories, and expenses. Integer UZS only.

CREATE TABLE IF NOT EXISTS public.payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL,
  order_id uuid NOT NULL,
  amount integer NOT NULL CHECK (amount > 0),
  payment_method public.payment_method NOT NULL,
  payment_status public.payment_status NOT NULL DEFAULT 'paid',
  transaction_reference text,
  idempotency_key text,
  recorded_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  paid_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (company_id, id),
  UNIQUE (company_id, idempotency_key),
  FOREIGN KEY (company_id, order_id) REFERENCES public.orders(company_id, id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS public.expense_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  name text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (company_id, id),
  UNIQUE (company_id, name)
);

CREATE TABLE IF NOT EXISTS public.expenses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  category_id uuid NOT NULL,
  amount integer NOT NULL CHECK (amount > 0),
  description text NOT NULL,
  recorded_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  incurred_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (company_id, id),
  FOREIGN KEY (company_id, category_id) REFERENCES public.expense_categories(company_id, id) ON DELETE RESTRICT
);


-- ============================================================================
-- SOURCE: 0008_subscriptions_notifications_audit.sql
-- ============================================================================
-- 0008_subscriptions_notifications_audit.sql
-- SaaS subscription plans, company subscriptions, notifications, and append-only audit logs.

CREATE TABLE IF NOT EXISTS public.subscription_plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text NOT NULL UNIQUE,
  name text NOT NULL,
  monthly_price_uzs integer NOT NULL DEFAULT 0 CHECK (monthly_price_uzs >= 0),
  max_orders_per_month integer,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.subscriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL UNIQUE REFERENCES public.companies(id) ON DELETE CASCADE,
  plan_id uuid NOT NULL REFERENCES public.subscription_plans(id) ON DELETE RESTRICT,
  status public.subscription_status NOT NULL DEFAULT 'trial',
  trial_ends_at timestamptz,
  current_period_start timestamptz NOT NULL DEFAULT now(),
  current_period_end timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  type text NOT NULL CHECK (type IN ('new_order', 'status_update', 'pickup_reminder', 'delivery_reminder', 'payment_reminder')),
  title text NOT NULL,
  body text NOT NULL,
  is_read boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Append-only audit logs
CREATE TABLE IF NOT EXISTS public.audit_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid REFERENCES public.companies(id) ON DELETE SET NULL,
  actor_user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  action text NOT NULL,
  entity_type text NOT NULL,
  entity_id uuid,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_subscriptions_updated_at BEFORE UPDATE ON public.subscriptions
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();


-- ============================================================================
-- SOURCE: 0009_functions_and_triggers.sql
-- ============================================================================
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


-- ============================================================================
-- SOURCE: 0010_rls_policies.sql
-- ============================================================================
-- 0010_rls_policies.sql
-- Deny-by-default Row Level Security across all application tables.

DO $$
DECLARE
  t text;
BEGIN
  FOR t IN
    SELECT unnest(ARRAY[
      'profiles', 'platform_admins', 'companies', 'company_memberships',
      'company_settings', 'branches', 'customers', 'customer_addresses',
      'customer_notes', 'service_categories', 'services', 'service_prices',
      'company_order_counters', 'orders', 'order_items', 'order_status_history',
      'employees', 'employee_assignments', 'deliveries', 'payments',
      'expense_categories', 'expenses', 'subscription_plans', 'subscriptions',
      'notifications', 'audit_logs'
    ])
  LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY;', t);
  END LOOP;
END $$;

-- Profiles: users can read/update only their own profile
CREATE POLICY profiles_select_own ON public.profiles
  FOR SELECT TO authenticated USING (id = auth.uid());
CREATE POLICY profiles_update_own ON public.profiles
  FOR UPDATE TO authenticated USING (id = auth.uid()) WITH CHECK (id = auth.uid());

-- Companies: active members can view their company; owners/platform admins can update
CREATE POLICY companies_select_member ON public.companies
  FOR SELECT TO authenticated
  USING (
    cleanix_internal.is_platform_admin()
    OR cleanix_internal.has_company_role(id, ARRAY['company_owner','manager','operator','cleaning_employee','courier','customer']::public.company_role[])
  );

CREATE POLICY companies_update_owner ON public.companies
  FOR UPDATE TO authenticated
  USING (cleanix_internal.has_company_role(id, ARRAY['company_owner']::public.company_role[]))
  WITH CHECK (cleanix_internal.has_company_role(id, ARRAY['company_owner']::public.company_role[]));

-- Company memberships: members see their own; owners manage memberships
CREATE POLICY memberships_select ON public.company_memberships
  FOR SELECT TO authenticated
  USING (
    user_id = auth.uid()
    OR cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager']::public.company_role[])
  );

CREATE POLICY memberships_manage_owner ON public.company_memberships
  FOR ALL TO authenticated
  USING (cleanix_internal.has_company_role(company_id, ARRAY['company_owner']::public.company_role[]))
  WITH CHECK (cleanix_internal.has_company_role(company_id, ARRAY['company_owner']::public.company_role[]));

-- Customers: staff (owner, manager, operator) manage; customers see own linked record
CREATE POLICY customers_select_staff_or_self ON public.customers
  FOR SELECT TO authenticated
  USING (
    cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager','operator']::public.company_role[])
    OR (user_id = auth.uid())
  );

CREATE POLICY customers_write_staff ON public.customers
  FOR ALL TO authenticated
  USING (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager','operator']::public.company_role[]))
  WITH CHECK (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager','operator']::public.company_role[]));

-- Internal CRM notes: strictly restricted to owner, manager, operator (no couriers/customers)
CREATE POLICY customer_notes_staff_only ON public.customer_notes
  FOR ALL TO authenticated
  USING (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager','operator']::public.company_role[]))
  WITH CHECK (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager','operator']::public.company_role[]));

-- Orders: staff manage; customers see own orders; assigned cleaners/couriers see assigned orders
CREATE POLICY orders_select_authorized ON public.orders
  FOR SELECT TO authenticated
  USING (
    cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager','operator']::public.company_role[])
    OR EXISTS (
      SELECT 1 FROM public.customers c
      WHERE c.id = orders.customer_id AND c.user_id = auth.uid()
    )
    OR EXISTS (
      SELECT 1 FROM public.deliveries d
      JOIN public.employees e ON e.id = d.courier_employee_id
      WHERE d.order_id = orders.id AND e.user_id = auth.uid()
    )
  );

CREATE POLICY orders_write_staff ON public.orders
  FOR ALL TO authenticated
  USING (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager','operator']::public.company_role[]))
  WITH CHECK (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager','operator']::public.company_role[]));

-- Deliveries: staff manage; couriers see & update only their assigned deliveries
CREATE POLICY deliveries_select_courier_or_staff ON public.deliveries
  FOR SELECT TO authenticated
  USING (
    cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager','operator']::public.company_role[])
    OR EXISTS (
      SELECT 1 FROM public.employees e
      WHERE e.id = deliveries.courier_employee_id AND e.user_id = auth.uid()
    )
  );

-- Payments & Expenses: strictly owner and manager
CREATE POLICY payments_finance_only ON public.payments
  FOR ALL TO authenticated
  USING (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager']::public.company_role[]))
  WITH CHECK (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager']::public.company_role[]));

CREATE POLICY expenses_finance_only ON public.expenses
  FOR ALL TO authenticated
  USING (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager']::public.company_role[]))
  WITH CHECK (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager']::public.company_role[]));

-- Subscriptions: company owner can read; only platform_admin can modify
CREATE POLICY subscriptions_select_owner ON public.subscriptions
  FOR SELECT TO authenticated
  USING (
    cleanix_internal.is_platform_admin()
    OR cleanix_internal.has_company_role(company_id, ARRAY['company_owner']::public.company_role[])
  );

CREATE POLICY subscriptions_platform_admin_only ON public.subscriptions
  FOR ALL TO authenticated
  USING (cleanix_internal.is_platform_admin())
  WITH CHECK (cleanix_internal.is_platform_admin());

-- Audit logs: append-only for trusted server/triggers; readable only by owner/platform admin
CREATE POLICY audit_logs_select_owner ON public.audit_logs
  FOR SELECT TO authenticated
  USING (
    cleanix_internal.is_platform_admin()
    OR (company_id IS NOT NULL AND cleanix_internal.has_company_role(company_id, ARRAY['company_owner']::public.company_role[]))
  );

-- Company settings & branches
CREATE POLICY company_settings_select_member ON public.company_settings
  FOR SELECT TO authenticated
  USING (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager','operator']::public.company_role[]));

CREATE POLICY branches_select_member ON public.branches
  FOR SELECT TO authenticated
  USING (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager','operator','cleaning_employee','courier']::public.company_role[]));

-- Customer addresses
CREATE POLICY customer_addresses_staff ON public.customer_addresses
  FOR ALL TO authenticated
  USING (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager','operator']::public.company_role[]))
  WITH CHECK (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager','operator']::public.company_role[]));

-- Services & categories & prices
CREATE POLICY service_categories_read ON public.service_categories
  FOR SELECT TO authenticated
  USING (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager','operator','cleaning_employee','courier','customer']::public.company_role[]));

CREATE POLICY services_read ON public.services
  FOR SELECT TO authenticated
  USING (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager','operator','cleaning_employee','courier','customer']::public.company_role[]));

CREATE POLICY service_prices_read ON public.service_prices
  FOR SELECT TO authenticated
  USING (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager','operator']::public.company_role[]));

-- Order items & status history
CREATE POLICY order_items_staff ON public.order_items
  FOR ALL TO authenticated
  USING (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager','operator']::public.company_role[]))
  WITH CHECK (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager','operator']::public.company_role[]));

CREATE POLICY order_status_history_read ON public.order_status_history
  FOR SELECT TO authenticated
  USING (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager','operator']::public.company_role[]));

-- Employees & assignments & expense categories & notifications
CREATE POLICY employees_staff_read ON public.employees
  FOR SELECT TO authenticated
  USING (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager','operator']::public.company_role[]) OR user_id = auth.uid());

CREATE POLICY employee_assignments_read ON public.employee_assignments
  FOR SELECT TO authenticated
  USING (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager','operator']::public.company_role[]));

CREATE POLICY expense_categories_finance ON public.expense_categories
  FOR ALL TO authenticated
  USING (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager']::public.company_role[]))
  WITH CHECK (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager']::public.company_role[]));

CREATE POLICY notifications_own ON public.notifications
  FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager']::public.company_role[]));

-- Additional write policies for services, employees, deliveries, settings, branches, and notifications
CREATE POLICY service_categories_write ON public.service_categories
  FOR ALL TO authenticated
  USING (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager']::public.company_role[]))
  WITH CHECK (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager']::public.company_role[]));

CREATE POLICY services_write ON public.services
  FOR ALL TO authenticated
  USING (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager']::public.company_role[]))
  WITH CHECK (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager']::public.company_role[]));

CREATE POLICY service_prices_write ON public.service_prices
  FOR ALL TO authenticated
  USING (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager']::public.company_role[]))
  WITH CHECK (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager']::public.company_role[]));

CREATE POLICY employees_write ON public.employees
  FOR ALL TO authenticated
  USING (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager']::public.company_role[]))
  WITH CHECK (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager']::public.company_role[]));

CREATE POLICY employee_assignments_write ON public.employee_assignments
  FOR ALL TO authenticated
  USING (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager','operator']::public.company_role[]))
  WITH CHECK (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager','operator']::public.company_role[]));

CREATE POLICY deliveries_write ON public.deliveries
  FOR ALL TO authenticated
  USING (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager','operator']::public.company_role[]))
  WITH CHECK (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager','operator']::public.company_role[]));

CREATE POLICY company_settings_write ON public.company_settings
  FOR ALL TO authenticated
  USING (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager']::public.company_role[]))
  WITH CHECK (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager']::public.company_role[]));

CREATE POLICY branches_write ON public.branches
  FOR ALL TO authenticated
  USING (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager']::public.company_role[]))
  WITH CHECK (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager']::public.company_role[]));

CREATE POLICY notifications_update_own ON public.notifications
  FOR UPDATE TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());


-- ============================================================================
-- SOURCE: 0011_pricing_engine.sql
-- ============================================================================
-- 0011_pricing_engine.sql
-- Additive pricing rules, company pricing settings, and order item pricing snapshots.

CREATE TABLE IF NOT EXISTS public.pricing_rules (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  name text NOT NULL,
  rule_type text NOT NULL CHECK (rule_type IN ('fixed_surcharge', 'percent_surcharge', 'per_unit_surcharge', 'alt_unit_price')),
  value numeric(12, 2) NOT NULL CHECK (value >= 0),
  priority integer NOT NULL DEFAULT 100,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (company_id, id)
);

CREATE TABLE IF NOT EXISTS public.company_pricing_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL UNIQUE REFERENCES public.companies(id) ON DELETE CASCADE,
  min_order_amount integer NOT NULL DEFAULT 0 CHECK (min_order_amount >= 0),
  free_delivery_threshold integer CHECK (free_delivery_threshold IS NULL OR free_delivery_threshold >= 0),
  default_pickup_fee integer NOT NULL DEFAULT 0 CHECK (default_pickup_fee >= 0),
  default_delivery_fee integer NOT NULL DEFAULT 0 CHECK (default_delivery_fee >= 0),
  max_discount_percent numeric(5, 2) NOT NULL DEFAULT 50 CHECK (max_discount_percent >= 0 AND max_discount_percent <= 100),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.order_item_pricing_snapshots (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL,
  order_item_id uuid NOT NULL,
  snapshot jsonb NOT NULL,
  calculation_version text NOT NULL DEFAULT '1.0.0',
  created_at timestamptz NOT NULL DEFAULT now(),
  FOREIGN KEY (company_id, order_item_id) REFERENCES public.order_items(company_id, id) ON DELETE CASCADE
);

CREATE TRIGGER trg_pricing_rules_updated_at BEFORE UPDATE ON public.pricing_rules
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_company_pricing_settings_updated_at BEFORE UPDATE ON public.company_pricing_settings
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

ALTER TABLE public.pricing_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.company_pricing_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_item_pricing_snapshots ENABLE ROW LEVEL SECURITY;

CREATE POLICY pricing_rules_select_member ON public.pricing_rules
  FOR SELECT TO authenticated
  USING (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager','operator']::public.company_role[]));

CREATE POLICY pricing_rules_write_admin ON public.pricing_rules
  FOR ALL TO authenticated
  USING (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager']::public.company_role[]))
  WITH CHECK (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager']::public.company_role[]));

CREATE POLICY pricing_settings_select_member ON public.company_pricing_settings
  FOR SELECT TO authenticated
  USING (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager','operator']::public.company_role[]));

CREATE POLICY pricing_settings_write_owner ON public.company_pricing_settings
  FOR ALL TO authenticated
  USING (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager']::public.company_role[]))
  WITH CHECK (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager']::public.company_role[]));

CREATE POLICY pricing_snapshots_select_staff ON public.order_item_pricing_snapshots
  FOR SELECT TO authenticated
  USING (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager','operator']::public.company_role[]));


-- ============================================================================
-- SOURCE: 0012_customer_portal.sql
-- ============================================================================
-- 0012_customer_portal.sql
-- Additive schema for public booking visibility, customer portal addresses,
-- cancellation requests, private customer reviews, and support requests.

ALTER TABLE public.companies
  ADD COLUMN IF NOT EXISTS public_booking_enabled boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS public_description text;

ALTER TABLE public.services
  ADD COLUMN IF NOT EXISTS is_public boolean NOT NULL DEFAULT false;

ALTER TABLE public.orders
  ADD COLUMN IF NOT EXISTS source text NOT NULL DEFAULT 'dashboard'
  CHECK (source IN ('dashboard', 'online_booking'));

CREATE TABLE IF NOT EXISTS public.customer_portal_addresses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  label text NOT NULL DEFAULT 'Uy' CHECK (label IN ('Uy', 'Ofis', 'Boshqa')),
  address text NOT NULL,
  instructions text,
  is_default boolean NOT NULL DEFAULT false,
  is_archived boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.order_cancellation_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL,
  order_id uuid NOT NULL,
  requested_by uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  reason text NOT NULL,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at timestamptz NOT NULL DEFAULT now(),
  FOREIGN KEY (company_id, order_id) REFERENCES public.orders(company_id, id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS public.customer_reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL,
  order_id uuid NOT NULL,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  rating integer NOT NULL CHECK (rating >= 1 AND rating <= 5),
  feedback text,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (order_id, user_id),
  FOREIGN KEY (company_id, order_id) REFERENCES public.orders(company_id, id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS public.customer_support_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  order_id uuid,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  category text NOT NULL CHECK (category IN ('order', 'delivery', 'pricing', 'quality', 'other')),
  message text NOT NULL,
  status text NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'in_review', 'resolved')),
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.customer_portal_addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_cancellation_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customer_reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customer_support_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY portal_addresses_own ON public.customer_portal_addresses
  FOR ALL TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE POLICY cancellation_requests_customer_own ON public.order_cancellation_requests
  FOR SELECT TO authenticated
  USING (
    requested_by = auth.uid()
    OR cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager','operator']::public.company_role[])
  );

CREATE POLICY reviews_own_or_company ON public.customer_reviews
  FOR SELECT TO authenticated
  USING (
    user_id = auth.uid()
    OR cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager']::public.company_role[])
  );

CREATE POLICY support_requests_own_or_company ON public.customer_support_requests
  FOR SELECT TO authenticated
  USING (
    user_id = auth.uid()
    OR cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager','operator']::public.company_role[])
  );


-- ============================================================================
-- SOURCE: 0013_workforce_management.sql
-- ============================================================================
-- 0013_workforce_management.sql
-- Additive schema for employee invitations (hashed tokens), tasks, shifts, and leave requests.

CREATE TABLE IF NOT EXISTS public.employee_invitations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  email text NOT NULL,
  role public.company_role NOT NULL CHECK (role IN ('manager', 'operator', 'cleaning_employee', 'courier')),
  branch_id uuid,
  token_hash text NOT NULL UNIQUE,
  invited_by uuid NOT NULL REFERENCES auth.users(id) ON DELETE RESTRICT,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'expired', 'revoked')),
  expires_at timestamptz NOT NULL,
  accepted_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  FOREIGN KEY (company_id, branch_id) REFERENCES public.branches(company_id, id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS public.employee_tasks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  order_id uuid,
  employee_id uuid,
  branch_id uuid,
  title text NOT NULL,
  description text,
  priority text NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'assigned', 'in_progress', 'completed', 'cancelled')),
  due_at timestamptz,
  started_at timestamptz,
  completed_at timestamptz,
  completion_notes text,
  created_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  FOREIGN KEY (company_id, order_id) REFERENCES public.orders(company_id, id) ON DELETE SET NULL,
  FOREIGN KEY (company_id, employee_id) REFERENCES public.employees(company_id, id) ON DELETE SET NULL,
  FOREIGN KEY (company_id, branch_id) REFERENCES public.branches(company_id, id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS public.employee_shifts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  employee_id uuid NOT NULL,
  branch_id uuid,
  starts_at timestamptz NOT NULL,
  ends_at timestamptz NOT NULL,
  break_minutes integer NOT NULL DEFAULT 0 CHECK (break_minutes >= 0),
  status text NOT NULL DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'completed', 'cancelled')),
  notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CHECK (ends_at > starts_at),
  FOREIGN KEY (company_id, employee_id) REFERENCES public.employees(company_id, id) ON DELETE CASCADE,
  FOREIGN KEY (company_id, branch_id) REFERENCES public.branches(company_id, id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS public.employee_leave_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  employee_id uuid NOT NULL,
  start_date date NOT NULL,
  end_date date NOT NULL,
  reason text,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'cancelled')),
  reviewed_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CHECK (end_date >= start_date),
  FOREIGN KEY (company_id, employee_id) REFERENCES public.employees(company_id, id) ON DELETE CASCADE
);

CREATE TRIGGER trg_employee_tasks_updated_at BEFORE UPDATE ON public.employee_tasks
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_employee_shifts_updated_at BEFORE UPDATE ON public.employee_shifts
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_employee_leave_updated_at BEFORE UPDATE ON public.employee_leave_requests
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

ALTER TABLE public.employee_invitations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.employee_tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.employee_shifts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.employee_leave_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY invitations_manage_admin ON public.employee_invitations
  FOR ALL TO authenticated
  USING (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager']::public.company_role[]))
  WITH CHECK (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager']::public.company_role[]));

CREATE POLICY tasks_select_authorized ON public.employee_tasks
  FOR SELECT TO authenticated
  USING (
    cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager','operator']::public.company_role[])
    OR EXISTS (
      SELECT 1 FROM public.employees e
      WHERE e.id = employee_tasks.employee_id AND e.user_id = auth.uid()
    )
  );

CREATE POLICY tasks_write_manager ON public.employee_tasks
  FOR ALL TO authenticated
  USING (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager','operator']::public.company_role[]))
  WITH CHECK (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager','operator']::public.company_role[]));

CREATE POLICY shifts_select_own_or_manager ON public.employee_shifts
  FOR SELECT TO authenticated
  USING (
    cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager']::public.company_role[])
    OR EXISTS (
      SELECT 1 FROM public.employees e
      WHERE e.id = employee_shifts.employee_id AND e.user_id = auth.uid()
    )
  );

CREATE POLICY leave_select_own_or_manager ON public.employee_leave_requests
  FOR SELECT TO authenticated
  USING (
    cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager']::public.company_role[])
    OR EXISTS (
      SELECT 1 FROM public.employees e
      WHERE e.id = employee_leave_requests.employee_id AND e.user_id = auth.uid()
    )
  );


-- ============================================================================
-- SOURCE: 0014_finance_analytics.sql
-- ============================================================================
-- 0014_finance_analytics.sql
-- Additive schema for payment reversals, expense corrections, and payment due dates.

ALTER TABLE public.orders
  ADD COLUMN IF NOT EXISTS payment_due_at timestamptz;

CREATE TABLE IF NOT EXISTS public.payment_reversals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  payment_id uuid NOT NULL,
  amount integer NOT NULL CHECK (amount > 0),
  reason text NOT NULL,
  reversed_by uuid NOT NULL REFERENCES auth.users(id) ON DELETE RESTRICT,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (payment_id),
  FOREIGN KEY (company_id, payment_id) REFERENCES public.payments(company_id, id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS public.expense_corrections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  expense_id uuid NOT NULL,
  amount integer NOT NULL CHECK (amount > 0),
  reason text NOT NULL,
  corrected_by uuid NOT NULL REFERENCES auth.users(id) ON DELETE RESTRICT,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (expense_id),
  FOREIGN KEY (company_id, expense_id) REFERENCES public.expenses(company_id, id) ON DELETE RESTRICT
);

ALTER TABLE public.payment_reversals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.expense_corrections ENABLE ROW LEVEL SECURITY;

CREATE POLICY payment_reversals_select_finance ON public.payment_reversals
  FOR SELECT TO authenticated
  USING (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager']::public.company_role[]));

CREATE POLICY payment_reversals_insert_finance ON public.payment_reversals
  FOR INSERT TO authenticated
  WITH CHECK (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager']::public.company_role[]));

CREATE POLICY expense_corrections_select_finance ON public.expense_corrections
  FOR SELECT TO authenticated
  USING (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager']::public.company_role[]));

CREATE POLICY expense_corrections_insert_finance ON public.expense_corrections
  FOR INSERT TO authenticated
  WITH CHECK (cleanix_internal.has_company_role(company_id, ARRAY['company_owner','manager']::public.company_role[]));


-- ============================================================================
-- SOURCE: 0015_onboarding_rls.sql
-- ============================================================================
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

COMMIT;

