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
