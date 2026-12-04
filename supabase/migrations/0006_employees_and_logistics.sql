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
