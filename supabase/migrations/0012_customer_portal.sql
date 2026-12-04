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
