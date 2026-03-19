-- Create hero_content table
CREATE TABLE IF NOT EXISTS hero_content (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  primary_cta_text TEXT,
  primary_cta_href TEXT,
  secondary_cta_text TEXT,
  secondary_cta_href TEXT,
  background_image TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

-- Enable RLS
ALTER TABLE hero_content ENABLE ROW LEVEL SECURITY;

-- Policy: Everyone can read hero content
CREATE POLICY "Anyone can view hero content"
  ON hero_content
  FOR SELECT
  USING (true);

-- Policy: Only authenticated users can update hero content
CREATE POLICY "Authenticated users can update hero content"
  ON hero_content
  FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- Policy: Only authenticated users can insert hero content
CREATE POLICY "Authenticated users can insert hero content"
  ON hero_content
  FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- Insert default hero content
INSERT INTO hero_content (
  title,
  subtitle,
  primary_cta_text,
  primary_cta_href,
  secondary_cta_text,
  secondary_cta_href
) VALUES (
  'Empowering Communities, Creating Lasting Change',
  'Join us in building a better future through education, healthcare, and sustainable development programs that transform lives across the globe.',
  'Donate Now',
  '/donate',
  'Become a Volunteer',
  '/volunteer'
);
