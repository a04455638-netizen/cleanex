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
