-- Create analyses table for storing scan history
CREATE TABLE public.analyses (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  image_url TEXT NOT NULL,
  image_name TEXT NOT NULL,
  verdict TEXT NOT NULL CHECK (verdict IN ('real', 'suspicious', 'fake')),
  confidence_score NUMERIC NOT NULL CHECK (confidence_score >= 0 AND confidence_score <= 100),
  deepfake_probability NUMERIC NOT NULL CHECK (deepfake_probability >= 0 AND deepfake_probability <= 100),
  ml_results JSONB,
  ai_forensic_report TEXT,
  forensic_details JSONB,
  heatmap_data JSONB
);

-- Enable RLS but allow public access for this research tool
ALTER TABLE public.analyses ENABLE ROW LEVEL SECURITY;

-- Allow anyone to read analyses (public research tool)
CREATE POLICY "Anyone can view analyses" 
ON public.analyses 
FOR SELECT 
USING (true);

-- Allow anyone to insert analyses (public research tool)
CREATE POLICY "Anyone can create analyses" 
ON public.analyses 
FOR INSERT 
WITH CHECK (true);

-- Allow anyone to delete their analyses (public research tool)
CREATE POLICY "Anyone can delete analyses" 
ON public.analyses 
FOR DELETE 
USING (true);