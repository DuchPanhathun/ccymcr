-- Create mission_commitment table
CREATE TABLE IF NOT EXISTS mission_commitment (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  eyebrow TEXT NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  paragraph_1 TEXT NOT NULL,
  paragraph_2 TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

-- Create mission_cta table
CREATE TABLE IF NOT EXISTS mission_cta (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  primary_button_text TEXT NOT NULL,
  primary_button_href TEXT NOT NULL,
  secondary_button_text TEXT NOT NULL,
  secondary_button_href TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

-- Enable RLS
ALTER TABLE mission_commitment ENABLE ROW LEVEL SECURITY;
ALTER TABLE mission_cta ENABLE ROW LEVEL SECURITY;

-- Policies for mission_commitment
CREATE POLICY "Anyone can view mission commitment"
  ON mission_commitment
  FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can update mission commitment"
  ON mission_commitment
  FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can insert mission commitment"
  ON mission_commitment
  FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- Policies for mission_cta
CREATE POLICY "Anyone can view mission cta"
  ON mission_cta
  FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can update mission cta"
  ON mission_cta
  FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can insert mission cta"
  ON mission_cta
  FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- Insert default commitment content
INSERT INTO mission_commitment (
  eyebrow,
  title,
  subtitle,
  paragraph_1,
  paragraph_2
) VALUES (
  'Our Commitment',
  'How We Measure Success',
  'We hold ourselves accountable to the communities we serve.',
  'We maintain rigorous financial accountability, with 95% of donations going directly to programs. All financial reports are publicly available, and we undergo annual third-party audits.',
  'Most importantly, 85% of our program leadership comes from the communities we serve, ensuring that local voices guide our work and local expertise drives our impact.'
);

-- Insert default CTA content
INSERT INTO mission_cta (
  title,
  description,
  primary_button_text,
  primary_button_href,
  secondary_button_text,
  secondary_button_href
) VALUES (
  'Join Us in Our Mission',
  'Whether through donations, volunteering, or spreading awareness, you can be part of creating lasting change.',
  'Support Our Mission',
  '/donate',
  'See Our Programs',
  '/programs'
);
