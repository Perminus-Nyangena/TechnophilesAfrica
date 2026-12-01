ALTER TABLE public.payment_items ADD COLUMN checkout_reference text;
ALTER TABLE public.payment_items ADD COLUMN checkout_user_id uuid;
ALTER TABLE public.payment_items ADD COLUMN checkout_url text;
COMMENT ON COLUMN public.payment_items.checkout_reference IS 'Permanent invoice checkout reservation; do not clear while a provider session may remain payable.';
UPDATE public.payment_items AS i SET checkout_reference = p.reference
FROM (SELECT DISTINCT ON (item_code) item_code, reference FROM public.payments WHERE item_code LIKE 'INV-%' ORDER BY item_code, created_at DESC) AS p
WHERE i.code = p.item_code AND i.kind = 'invoice' AND i.checkout_reference IS NULL;
CREATE UNIQUE INDEX payment_items_checkout_reference_unique ON public.payment_items(checkout_reference);