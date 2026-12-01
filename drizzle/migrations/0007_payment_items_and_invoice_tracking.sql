CREATE TABLE public.payment_items (
  id uuid not null default gen_random_uuid(),
  kind text not null,
  code text not null unique,
  label text not null,
  description text not null default ''::text,
  category text not null,
  amount integer not null,
  currency text not null default 'KES'::text,
  status text not null default 'open'::text,
  customer_email text not null default ''::text,
  paid_reference text,
  created_at timestamp with time zone not null default now(),
  paid_at timestamp with time zone,
  CONSTRAINT payment_items_kind_check CHECK (kind IN ('fixed','invoice')),
  CONSTRAINT payment_items_category_check CHECK (category IN ('services','digital','physical')),
  CONSTRAINT payment_items_status_check CHECK (status IN ('open','paid','cancelled'))
);
GRANT SELECT ON public.payment_items TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.payment_items TO authenticated;
GRANT ALL ON public.payment_items TO service_role;
ALTER TABLE public.payment_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read open fixed price options" ON public.payment_items FOR SELECT TO anon, authenticated USING (kind = 'fixed' AND status = 'open');
CREATE POLICY "Owner manages payment items" ON public.payment_items FOR ALL TO authenticated USING (is_owner()) WITH CHECK (is_owner());
ALTER TABLE public.payments ADD COLUMN item_code text not null default ''::text;