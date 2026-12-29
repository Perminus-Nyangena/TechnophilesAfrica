-- 1. Public listing details only; the full row stays private to its seller and the owner.
CREATE FUNCTION public.approved_seller_listings(p_venture text DEFAULT NULL)
RETURNS TABLE (id uuid, venture text, name text, description text, price integer, payment_code text)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT p.id, p.venture, p.name, p.description, p.price, p.payment_code
  FROM public.seller_products p
  WHERE p.status = 'approved' AND (p_venture IS NULL OR p.venture = p_venture)
  ORDER BY p.reviewed_at DESC NULLS LAST, p.id
  LIMIT 48;
$$;
REVOKE ALL ON FUNCTION public.approved_seller_listings(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.approved_seller_listings(text) TO anon, authenticated, service_role;
DROP POLICY "Anyone sees approved products" ON public.seller_products;
REVOKE ALL ON public.seller_products FROM anon;

-- 2. Owner access was granted once; no self service path remains.
DROP FUNCTION public.claim_owner();

-- 3. Customer reviews, hidden until the owner approves them.
CREATE TABLE public.product_reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_key text NOT NULL CHECK (product_key ~ '^(real-artisan|seller|shop):[a-z0-9][a-z0-9-]{0,119}$'),
  user_id uuid NOT NULL DEFAULT auth.uid(),
  display_name text NOT NULL CHECK (char_length(btrim(display_name)) BETWEEN 2 AND 60),
  rating smallint NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment text NOT NULL CHECK (char_length(btrim(comment)) BETWEEN 10 AND 1000),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved','rejected')),
  created_at timestamptz NOT NULL DEFAULT now(),
  reviewed_at timestamptz,
  UNIQUE (user_id, product_key)
);
GRANT SELECT, DELETE ON public.product_reviews TO authenticated;
GRANT INSERT (product_key, display_name, rating, comment) ON public.product_reviews TO authenticated;
GRANT UPDATE (status) ON public.product_reviews TO authenticated;
GRANT ALL ON public.product_reviews TO service_role;
ALTER TABLE public.product_reviews ENABLE ROW LEVEL SECURITY;
CREATE INDEX product_reviews_key_status_idx ON public.product_reviews (product_key, status);
CREATE INDEX product_reviews_status_created_idx ON public.product_reviews (status, created_at DESC);

CREATE POLICY "Reviewers and owner read reviews" ON public.product_reviews FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR public.is_owner());
CREATE POLICY "Signed in visitors submit reviews" ON public.product_reviews FOR INSERT TO authenticated
  WITH CHECK (user_id = auth.uid() AND status = 'pending' AND COALESCE((auth.jwt() ->> 'is_anonymous')::boolean, false) = false);
CREATE POLICY "Reviewers remove own reviews" ON public.product_reviews FOR DELETE TO authenticated
  USING (user_id = auth.uid());
CREATE POLICY "Owner decides on reviews" ON public.product_reviews FOR UPDATE TO authenticated
  USING (public.is_owner()) WITH CHECK (public.is_owner());

CREATE FUNCTION public.product_reviews_guard()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF TG_OP = 'UPDATE' THEN
    IF NEW.status IS DISTINCT FROM OLD.status THEN NEW.reviewed_at := now(); END IF;
    RETURN NEW;
  END IF;
  NEW.display_name := btrim(NEW.display_name);
  NEW.comment := btrim(NEW.comment);
  IF NEW.product_key LIKE 'seller:%' AND NOT EXISTS (
    SELECT 1 FROM public.seller_products p
    WHERE 'seller:' || p.id::text = NEW.product_key AND p.status = 'approved' AND p.seller_id <> NEW.user_id
  ) THEN
    RAISE EXCEPTION 'This product cannot be reviewed by this account';
  END IF;
  IF (SELECT count(*) FROM public.product_reviews r WHERE r.user_id = NEW.user_id AND r.status = 'pending') >= 10 THEN
    RAISE EXCEPTION 'You already have 10 reviews waiting for approval';
  END IF;
  RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION public.product_reviews_guard() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER product_reviews_guard BEFORE INSERT OR UPDATE ON public.product_reviews
  FOR EACH ROW EXECUTE FUNCTION public.product_reviews_guard();

CREATE FUNCTION public.approved_product_reviews(p_product_key text)
RETURNS TABLE (id uuid, display_name text, rating smallint, comment text, created_at timestamptz)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT r.id, r.display_name, r.rating, r.comment, r.created_at
  FROM public.product_reviews r
  WHERE r.product_key = p_product_key AND r.status = 'approved'
  ORDER BY r.created_at DESC, r.id
  LIMIT 100;
$$;
CREATE FUNCTION public.product_rating_summary()
RETURNS TABLE (product_key text, average numeric, review_count bigint)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT r.product_key, round(avg(r.rating), 1), count(*)
  FROM public.product_reviews r WHERE r.status = 'approved'
  GROUP BY r.product_key;
$$;
REVOKE ALL ON FUNCTION public.approved_product_reviews(text), public.product_rating_summary() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.approved_product_reviews(text), public.product_rating_summary() TO anon, authenticated, service_role;