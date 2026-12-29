CREATE TABLE public.scheduled_social_posts (
  slug text PRIMARY KEY,
  author_id text NOT NULL,
  content text NOT NULL CHECK (char_length(content) BETWEEN 1 AND 3000),
  publish_after timestamptz NOT NULL,
  publish_before timestamptz NOT NULL,
  status text NOT NULL DEFAULT 'scheduled' CHECK (status IN ('scheduled','publishing','published','uncertain','cancelled')),
  started_at timestamptz,
  external_id text,
  last_error text,
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK (publish_before > publish_after)
);
REVOKE ALL ON public.scheduled_social_posts FROM PUBLIC, anon, authenticated;
GRANT ALL ON public.scheduled_social_posts TO service_role;
ALTER TABLE public.scheduled_social_posts ENABLE ROW LEVEL SECURITY;

CREATE FUNCTION public.claim_scheduled_social_post(p_slug text)
RETURNS SETOF public.scheduled_social_posts
LANGUAGE sql SECURITY DEFINER SET search_path = public AS $$
  UPDATE public.scheduled_social_posts
  SET status = 'publishing', started_at = clock_timestamp(), last_error = NULL
  WHERE slug = p_slug AND status = 'scheduled'
    AND clock_timestamp() >= publish_after AND clock_timestamp() < publish_before
  RETURNING *;
$$;
REVOKE ALL ON FUNCTION public.claim_scheduled_social_post(text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.claim_scheduled_social_post(text) TO service_role;

INSERT INTO public.scheduled_social_posts (slug, author_id, publish_after, publish_before, content) VALUES (
'partners-2027', 'wjLrXcer0w', '2027-01-05 08:00:00+03', '2027-01-05 09:00:00+03',
$post$Who should we be building with in 2027?

At Technophiles we are building businesses for Africa's producers. The programme models behind these five have been tested and proven with my own money. The digital platforms are in development, so this is the right time to help shape them.

• Real Artisan: shops, hotels and corporate gift buyers interested in Kenyan craft
• AgroEvolution: farmers, processors, schools and retailers
• HealthConnect: doctors, pharmacists and clinics
• Fin Clean Tech: clean cooking, solar lighting and clean water partners
• EcoCircular: organisations with electronic, agricultural or other waste to recover

If one of these is you, tell us what you need:
https://technophilesafrica.com/portfolio?utm_source=linkedin&utm_medium=social&utm_campaign=partners_2027

#Kenya #MadeInKenya #Agribusiness #CleanEnergy #CircularEconomy$post$);