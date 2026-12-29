DROP POLICY IF EXISTS "Investors save own interests" ON public.investor_interests;
CREATE POLICY "Investors save own interests" ON public.investor_interests FOR INSERT TO authenticated
  WITH CHECK (
    user_id = (select auth.uid())
    AND coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false) = false
    AND lower(email) = lower(coalesce((select auth.jwt() ->> 'email'), ''))
  );

DROP POLICY IF EXISTS "Investors update own interests" ON public.investor_interests;
CREATE POLICY "Investors update own interests" ON public.investor_interests FOR UPDATE TO authenticated
  USING (user_id = (select auth.uid()))
  WITH CHECK (
    user_id = (select auth.uid())
    AND coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false) = false
    AND lower(email) = lower(coalesce((select auth.jwt() ->> 'email'), ''))
  );