CREATE TABLE public.investor_enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_id UUID NOT NULL UNIQUE,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  organisation TEXT NOT NULL DEFAULT '',
  phone TEXT NOT NULL DEFAULT '',
  interests TEXT NOT NULL,
  summary TEXT,
  recommendations JSONB,
  next_steps JSONB,
  enquiry_sent BOOLEAN NOT NULL DEFAULT FALSE,
  delivery_error TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX investor_enquiries_created_idx ON public.investor_enquiries (created_at DESC);

GRANT ALL ON public.investor_enquiries TO service_role;

ALTER TABLE public.investor_enquiries ENABLE ROW LEVEL SECURITY;