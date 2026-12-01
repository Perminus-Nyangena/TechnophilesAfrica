CREATE TABLE public.venture_enquiries (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), created_at timestamptz NOT NULL DEFAULT now(),
 venture text NOT NULL CHECK (venture IN ('agroevolution','healthconnect','ecocircular','sherise','fin-clean-tech','prime-sustainable')),
 role text NOT NULL CHECK (length(role) BETWEEN 1 AND 120),
 name text NOT NULL CHECK (length(name) BETWEEN 1 AND 120),
 phone text NOT NULL CHECK (length(phone) BETWEEN 1 AND 40),
 email text NOT NULL DEFAULT '' CHECK (length(email) <= 254),
 organisation text NOT NULL DEFAULT '' CHECK (length(organisation) <= 200),
 country text NOT NULL CHECK (length(country) BETWEEN 1 AND 100),
 region text NOT NULL DEFAULT '' CHECK (length(region) <= 120),
 interest text NOT NULL DEFAULT '' CHECK (length(interest) <= 500),
 message text NOT NULL DEFAULT '' CHECK (length(message) <= 4000),
 consent boolean NOT NULL CHECK (consent IS TRUE),
 page_path text NOT NULL CHECK (length(page_path) <= 500)
);
GRANT SELECT ON public.venture_enquiries TO authenticated;
GRANT ALL ON public.venture_enquiries TO service_role;
ALTER TABLE public.venture_enquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Owner reads venture enquiries" ON public.venture_enquiries FOR SELECT TO authenticated USING (public.is_owner());
CREATE INDEX venture_enquiries_created_at ON public.venture_enquiries(created_at DESC);