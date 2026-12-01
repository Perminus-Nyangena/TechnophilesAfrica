CREATE TABLE public.real_artisan_enquiries (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), created_at timestamptz NOT NULL DEFAULT now(),
 kind text NOT NULL CHECK(kind IN ('buyer','artisan')),
 name text NOT NULL CHECK(length(name) BETWEEN 1 AND 120),
 email text NOT NULL DEFAULT '' CHECK(length(email)<=254), phone text NOT NULL DEFAULT '' CHECK(length(phone)<=40),
 organisation text NOT NULL DEFAULT '' CHECK(length(organisation)<=200), country text NOT NULL CHECK(length(country) BETWEEN 1 AND 100),
 region text NOT NULL DEFAULT '' CHECK(length(region)<=120), buyer_type text NOT NULL DEFAULT '' CHECK(length(buyer_type)<=100),
 crafts text[] NOT NULL DEFAULT '{}' CHECK(cardinality(crafts)<=24), quantities text NOT NULL DEFAULT '' CHECK(length(quantities)<=200),
 target_price text NOT NULL DEFAULT '' CHECK(length(target_price)<=120), delivery_date date,
 artisan_count integer CHECK(artisan_count BETWEEN 1 AND 1000000), monthly_capacity text NOT NULL DEFAULT '' CHECK(length(monthly_capacity)<=200),
 message text NOT NULL DEFAULT '' CHECK(length(message)<=4000), consent boolean NOT NULL CHECK(consent IS TRUE),
 page_path text NOT NULL CHECK(length(page_path)<=500),
 CHECK(kind <> 'buyer' OR (length(email)>3 AND length(buyer_type)>0 AND length(message)>0)),
 CHECK(kind <> 'artisan' OR (length(phone)>0 AND cardinality(crafts)>0))
);
GRANT SELECT ON public.real_artisan_enquiries TO authenticated;
GRANT ALL ON public.real_artisan_enquiries TO service_role;
ALTER TABLE public.real_artisan_enquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Owner reads Real Artisan enquiries" ON public.real_artisan_enquiries FOR SELECT TO authenticated USING(public.is_owner());
CREATE INDEX real_artisan_enquiries_created_at ON public.real_artisan_enquiries(created_at DESC);
COMMENT ON TABLE public.real_artisan_enquiries IS 'Public submissions are insert only through the validated rate limited real-artisan-enquiry edge function. Direct anonymous access is denied to prevent bypass.';
CREATE TABLE public.real_artisan_rate_limits (key text PRIMARY KEY, window_start timestamptz NOT NULL DEFAULT now(), attempts integer NOT NULL DEFAULT 1);
GRANT ALL ON public.real_artisan_rate_limits TO service_role;
ALTER TABLE public.real_artisan_rate_limits ENABLE ROW LEVEL SECURITY;
CREATE OR REPLACE FUNCTION public.consume_real_artisan_limit(p_key text) RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE n integer;
BEGIN
 INSERT INTO public.real_artisan_rate_limits AS r(key) VALUES(p_key)
 ON CONFLICT(key) DO UPDATE SET attempts=CASE WHEN r.window_start < now()-interval '1 hour' THEN 1 ELSE r.attempts+1 END,
 window_start=CASE WHEN r.window_start < now()-interval '1 hour' THEN now() ELSE r.window_start END RETURNING attempts INTO n;
 RETURN n<=5;
END; $$;
REVOKE ALL ON FUNCTION public.consume_real_artisan_limit(text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.consume_real_artisan_limit(text) TO service_role;