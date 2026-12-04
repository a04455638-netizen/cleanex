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
