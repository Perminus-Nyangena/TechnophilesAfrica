CREATE TABLE public.investor_interests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL UNIQUE,
  name text NOT NULL,
  email text NOT NULL,
  organisation text NOT NULL DEFAULT '',
  sectors text[] NOT NULL,
  alerts_consent boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.investor_interests TO authenticated;
GRANT ALL ON public.investor_interests TO service_role;
ALTER TABLE public.investor_interests ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.investor_interests_guard() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  NEW.name := btrim(NEW.name); NEW.email := lower(btrim(NEW.email)); NEW.organisation := btrim(NEW.organisation);
  IF length(NEW.name) < 2 OR length(NEW.name) > 100 THEN RAISE EXCEPTION 'Invalid name'; END IF;
  IF NEW.email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' OR length(NEW.email) > 255 THEN RAISE EXCEPTION 'Invalid email'; END IF;
  IF length(NEW.organisation) > 150 THEN RAISE EXCEPTION 'Invalid organisation'; END IF;
  IF cardinality(NEW.sectors) < 1 OR cardinality(NEW.sectors) > 7 OR NOT (NEW.sectors <@ ARRAY['agriculture','artisan-commerce','circular-economy','womens-enterprise','health','clean-energy','inclusive-finance']) THEN RAISE EXCEPTION 'Invalid sectors'; END IF;
  NEW.updated_at := now();
  IF TG_OP = 'UPDATE' THEN NEW.user_id := OLD.user_id; NEW.created_at := OLD.created_at; END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER investor_interests_guard BEFORE INSERT OR UPDATE ON public.investor_interests FOR EACH ROW EXECUTE FUNCTION public.investor_interests_guard();

CREATE POLICY "Investors save own interests" ON public.investor_interests FOR INSERT TO authenticated
  WITH CHECK (user_id = auth.uid() AND coalesce((auth.jwt()->>'is_anonymous')::boolean, false) = false);
CREATE POLICY "Investors update own interests" ON public.investor_interests FOR UPDATE TO authenticated
  USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid() AND coalesce((auth.jwt()->>'is_anonymous')::boolean, false) = false);
CREATE POLICY "Investors read own interests" ON public.investor_interests FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR public.is_owner());