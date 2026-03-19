-- Create programs_approach_heading table
CREATE TABLE IF NOT EXISTS programs_approach_heading (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  eyebrow TEXT NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

-- Create programs_approach_steps table
CREATE TABLE IF NOT EXISTS programs_approach_steps (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  step_number INTEGER NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  display_order INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

-- Create programs_cta table
CREATE TABLE IF NOT EXISTS programs_cta (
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
ALTER TABLE programs_approach_heading ENABLE ROW LEVEL SECURITY;
ALTER TABLE programs_approach_steps ENABLE ROW LEVEL SECURITY;
ALTER TABLE programs_cta ENABLE ROW LEVEL SECURITY;

-- Policies for programs_approach_heading
CREATE POLICY "Anyone can view programs approach heading"
  ON programs_approach_heading
  FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can update programs approach heading"
  ON programs_approach_heading
  FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can insert programs approach heading"
  ON programs_approach_heading
  FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- Policies for programs_approach_steps
CREATE POLICY "Anyone can view programs approach steps"
  ON programs_approach_steps
  FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can update programs approach steps"
  ON programs_approach_steps
  FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can insert programs approach steps"
  ON programs_approach_steps
  FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can delete programs approach steps"
  ON programs_approach_steps
  FOR DELETE
  USING (auth.role() = 'authenticated');

-- Policies for programs_cta
CREATE POLICY "Anyone can view programs cta"
  ON programs_cta
  FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can update programs cta"
  ON programs_cta
  FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can insert programs cta"
  ON programs_cta
  FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- Insert default heading
INSERT INTO programs_approach_heading (
  eyebrow,
  title,
  subtitle
) VALUES (
  'Our Approach',
  'How We Implement Programs',
  'Every program follows our proven methodology for sustainable impact.'
);

-- Insert default steps
INSERT INTO programs_approach_steps (step_number, title, description, display_order) VALUES
(
  1,
  'Community Assessment',
  'We listen to local needs and work with community leaders to identify priorities.',
  1
),
(
  2,
  'Co-Design Solutions',
  'Together with local partners, we design culturally appropriate and sustainable programs.',
  2
),
(
  3,
  'Implementation & Training',
  'We provide resources and training, empowering local teams to lead implementation.',
  3
),
(
  4,
  'Monitor & Sustain',
  'Ongoing evaluation and community ownership ensure long-term success and impact.',
  4
);

-- Insert default CTA
INSERT INTO programs_cta (
  title,
  description,
  primary_button_text,
  primary_button_href,
  secondary_button_text,
  secondary_button_href
) VALUES (
  'Support a Program Today',
  'Your donation directly funds these life-changing programs. Choose a cause close to your heart and make a difference.',
  'Donate Now',
  '/donate',
  'See Our Impact',
  '/impact'
);
