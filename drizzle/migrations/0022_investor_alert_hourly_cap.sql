CREATE TABLE public.investor_alert_send_gate (
  singleton boolean PRIMARY KEY DEFAULT true CHECK (singleton),
  last_started_at timestamptz
);
REVOKE ALL ON public.investor_alert_send_gate FROM PUBLIC, anon, authenticated;
GRANT ALL ON public.investor_alert_send_gate TO service_role;
ALTER TABLE public.investor_alert_send_gate ENABLE ROW LEVEL SECURITY;
INSERT INTO public.investor_alert_send_gate(singleton) VALUES (true);

CREATE FUNCTION public.claim_investor_alert_campaign(p_owner_id uuid, p_opportunity_id uuid, p_preview_token uuid)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_last timestamptz;
  v_now timestamptz;
  v_claimed uuid;
BEGIN
  IF NOT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = p_owner_id AND role = 'owner') THEN
    RETURN jsonb_build_object('status', 'forbidden');
  END IF;
  SELECT last_started_at INTO v_last FROM public.investor_alert_send_gate WHERE singleton = true FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'Alert sending safeguard unavailable'; END IF;
  v_now := clock_timestamp();
  IF v_last IS NOT NULL AND v_last > v_now - interval '1 hour' THEN
    RETURN jsonb_build_object('status', 'limited', 'retry_after_seconds', greatest(1, ceil(extract(epoch FROM (v_last + interval '1 hour' - v_now)))::integer));
  END IF;
  UPDATE public.investor_opportunities
    SET preview_token = NULL, preview_expires_at = NULL, approved_at = v_now
    WHERE id = p_opportunity_id AND preview_token = p_preview_token AND preview_expires_at > v_now
    RETURNING id INTO v_claimed;
  IF v_claimed IS NULL THEN RETURN jsonb_build_object('status', 'invalid_preview'); END IF;
  UPDATE public.investor_alert_send_gate SET last_started_at = v_now WHERE singleton = true;
  RETURN jsonb_build_object('status', 'claimed');
END $$;
REVOKE ALL ON FUNCTION public.claim_investor_alert_campaign(uuid,uuid,uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.claim_investor_alert_campaign(uuid,uuid,uuid) TO service_role;