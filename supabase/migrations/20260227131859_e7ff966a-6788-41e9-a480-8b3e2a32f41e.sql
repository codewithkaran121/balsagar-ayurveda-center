-- Create table for consultation form submissions
CREATE TABLE public.consultation_leads (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  preferred_date DATE,
  message TEXT,
  source TEXT DEFAULT 'website',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create table for dosha quiz leads
CREATE TABLE public.dosha_quiz_leads (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  dosha_result TEXT NOT NULL,
  answers JSONB,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.consultation_leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.dosha_quiz_leads ENABLE ROW LEVEL SECURITY;

-- Allow anonymous inserts (public lead capture forms - no auth required)
CREATE POLICY "Anyone can submit consultation leads"
  ON public.consultation_leads FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can submit dosha quiz leads"
  ON public.dosha_quiz_leads FOR INSERT
  WITH CHECK (true);