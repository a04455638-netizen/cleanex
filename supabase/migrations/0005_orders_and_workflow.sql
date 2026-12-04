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
