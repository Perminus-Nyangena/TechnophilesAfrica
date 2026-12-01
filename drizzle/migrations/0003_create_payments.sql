CREATE TABLE public.payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference text NOT NULL UNIQUE,
  category text NOT NULL CHECK (category IN ('services','digital','physical')),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL DEFAULT '',
  description text NOT NULL,
  amount integer NOT NULL CHECK (amount BETWEEN 100 AND 1000000),
  currency text NOT NULL DEFAULT 'KES' CHECK (currency = 'KES'),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','paid','failed')),
  paystack_transaction_id text,
  channel text,
  emails_sent boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  paid_at timestamptz
);
REVOKE ALL ON public.payments FROM anon;
GRANT SELECT ON public.payments TO authenticated;
GRANT ALL ON public.payments TO service_role;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Owner can read payments" ON public.payments FOR SELECT TO authenticated USING (public.is_owner());
CREATE INDEX payments_created_at_idx ON public.payments (created_at DESC);