CREATE TABLE public.enquiry_rate_limits (
  key text PRIMARY KEY,
  window_start timestamptz NOT NULL DEFAULT now(),
  attempts integer NOT NULL DEFAULT 0
);
GRANT ALL ON public.enquiry_rate_limits TO service_role;
ALTER TABLE public.enquiry_rate_limits ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Service manages enquiry limits" ON public.enquiry_rate_limits FOR ALL TO service_role USING (true) WITH CHECK (true);

CREATE OR REPLACE FUNCTION public.consume_enquiry_limits(p_keys text[])
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE k text; n integer; allowed boolean := true; current_time timestamptz := clock_timestamp();
BEGIN
  IF p_keys IS NULL OR cardinality(p_keys) < 1 OR cardinality(p_keys) > 2 THEN
    RAISE EXCEPTION 'Invalid limit keys';
  END IF;
  FOR k IN SELECT DISTINCT unnest(p_keys) ORDER BY 1 LOOP
    IF k IS NULL OR k !~ '^[a-f0-9]{64}$' THEN RAISE EXCEPTION 'Invalid limit key'; END IF;
    INSERT INTO public.enquiry_rate_limits AS r(key, window_start, attempts)
    VALUES(k, current_time, 1)
    ON CONFLICT(key) DO UPDATE SET
      attempts = CASE WHEN r.window_start <= current_time - interval '1 hour' THEN 1 ELSE LEAST(r.attempts + 1, 6) END,
      window_start = CASE WHEN r.window_start <= current_time - interval '1 hour' THEN current_time ELSE r.window_start END
    RETURNING attempts INTO n;
    IF n > 5 THEN allowed := false; END IF;
  END LOOP;
  RETURN allowed;
END;
$$;
REVOKE ALL ON FUNCTION public.consume_enquiry_limits(text[]) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.consume_enquiry_limits(text[]) TO service_role;

ALTER TABLE public.venture_enquiries ADD COLUMN submission_id uuid;
CREATE UNIQUE INDEX venture_enquiries_submission_id_unique ON public.venture_enquiries(submission_id);
ALTER TABLE public.real_artisan_enquiries ADD COLUMN submission_id uuid;
CREATE UNIQUE INDEX real_artisan_enquiries_submission_id_unique ON public.real_artisan_enquiries(submission_id);