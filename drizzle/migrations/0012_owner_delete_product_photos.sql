CREATE POLICY "Owner deletes product photos" ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'seller-products' AND public.is_owner());