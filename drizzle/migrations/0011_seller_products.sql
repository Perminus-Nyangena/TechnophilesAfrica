CREATE TABLE public.seller_products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  seller_id uuid NOT NULL,
  seller_name text NOT NULL,
  seller_phone text NOT NULL DEFAULT '',
  venture text NOT NULL CHECK (venture IN ('real-artisan','agroevolution','sherise','fin-clean-tech','healthconnect')),
  name text NOT NULL CHECK (char_length(name) BETWEEN 2 AND 80),
  description text NOT NULL CHECK (char_length(description) BETWEEN 20 AND 1000),
  price integer NOT NULL CHECK (price BETWEEN 100 AND 1000000),
  image_path text NOT NULL,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved','rejected')),
  ai_status text NOT NULL DEFAULT 'waiting' CHECK (ai_status IN ('waiting','done','failed')),
  ai_score integer,
  ai_recommendation text,
  ai_flags jsonb,
  ai_summary text,
  ai_checked_at timestamptz,
  review_note text NOT NULL DEFAULT '',
  payment_code text,
  reviewed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.seller_products TO authenticated;
GRANT SELECT ON public.seller_products TO anon;
GRANT ALL ON public.seller_products TO service_role;
ALTER TABLE public.seller_products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone sees approved products" ON public.seller_products FOR SELECT TO anon, authenticated USING (status = 'approved');
CREATE POLICY "Sellers see own products" ON public.seller_products FOR SELECT TO authenticated USING (seller_id = auth.uid());
CREATE POLICY "Sellers submit own products" ON public.seller_products FOR INSERT TO authenticated WITH CHECK (seller_id = auth.uid() AND image_path LIKE auth.uid()::text || '/%');
CREATE POLICY "Sellers withdraw pending products" ON public.seller_products FOR DELETE TO authenticated USING (seller_id = auth.uid() AND status = 'pending');
CREATE POLICY "Owner manages products" ON public.seller_products FOR ALL TO authenticated USING (public.is_owner()) WITH CHECK (public.is_owner());

-- Sellers can never set review or AI fields; cap pending submissions per seller.
CREATE OR REPLACE FUNCTION public.seller_products_guard()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF TG_OP = 'INSERT' AND NOT public.is_owner() AND auth.role() <> 'service_role' THEN
    NEW.status := 'pending'; NEW.ai_status := 'waiting'; NEW.ai_score := NULL; NEW.ai_recommendation := NULL;
    NEW.ai_flags := NULL; NEW.ai_summary := NULL; NEW.ai_checked_at := NULL; NEW.review_note := '';
    NEW.payment_code := NULL; NEW.reviewed_at := NULL; NEW.created_at := now();
    IF (SELECT count(*) FROM public.seller_products WHERE seller_id = NEW.seller_id AND status = 'pending') >= 10 THEN
      RAISE EXCEPTION 'You already have 10 products waiting for review';
    END IF;
  END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER seller_products_guard BEFORE INSERT ON public.seller_products FOR EACH ROW EXECUTE FUNCTION public.seller_products_guard();

CREATE POLICY "Sellers upload own product photos" ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'seller-products' AND (storage.foldername(name))[1] = auth.uid()::text);
CREATE POLICY "Sellers view own product photos" ON storage.objects FOR SELECT TO authenticated
  USING (bucket_id = 'seller-products' AND (storage.foldername(name))[1] = auth.uid()::text);
CREATE POLICY "Owner views product photos" ON storage.objects FOR SELECT TO authenticated
  USING (bucket_id = 'seller-products' AND public.is_owner());
CREATE POLICY "Anyone views approved product photos" ON storage.objects FOR SELECT TO anon, authenticated
  USING (bucket_id = 'seller-products' AND EXISTS (SELECT 1 FROM public.seller_products p WHERE p.image_path = storage.objects.name AND p.status = 'approved'));