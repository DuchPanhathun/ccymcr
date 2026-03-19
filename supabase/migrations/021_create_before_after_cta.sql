-- Create before_after_heading table
CREATE TABLE IF NOT EXISTS before_after_heading (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  eyebrow TEXT NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

-- Create before_after_cards table
CREATE TABLE IF NOT EXISTS before_after_cards (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  badge TEXT NOT NULL,
  badge_color TEXT NOT NULL,
  display_order INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

-- Create impact_cta table
CREATE TABLE IF NOT EXISTS impact_cta (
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
ALTER TABLE before_after_heading ENABLE ROW LEVEL SECURITY;
ALTER TABLE before_after_cards ENABLE ROW LEVEL SECURITY;
ALTER TABLE impact_cta ENABLE ROW LEVEL SECURITY;

-- Policies for before_after_heading
CREATE POLICY "Anyone can view before after heading"
  ON before_after_heading
  FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can update before after heading"
  ON before_after_heading
  FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can insert before after heading"
  ON before_after_heading
  FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- Policies for before_after_cards
CREATE POLICY "Anyone can view before after cards"
  ON before_after_cards
  FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can update before after cards"
  ON before_after_cards
  FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can insert before after cards"
  ON before_after_cards
  FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can delete before after cards"
  ON before_after_cards
  FOR DELETE
  USING (auth.role() = 'authenticated');

-- Policies for impact_cta
CREATE POLICY "Anyone can view impact cta"
  ON impact_cta
  FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can update impact cta"
  ON impact_cta
  FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can insert impact cta"
  ON impact_cta
  FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- Insert default heading
INSERT INTO before_after_heading (eyebrow, title, subtitle) VALUES (
  'Community Impact',
  'Before & After',
  'Visual proof of the transformation we create together.'
);

-- Insert default cards
INSERT INTO before_after_cards (title, description, badge, badge_color, display_order) VALUES
(
  'Rural Kenya School',
  'From a single classroom under a tree to a full primary school with 6 classrooms, library, computer lab, and 300 enrolled students.',
  '2010 → 2025',
  'green',
  1
),
(
  'Bangladesh Water Access',
  'Village transformed from 3-hour water collection journeys to 12 community wells serving 5,000 families with clean drinking water.',
  '2015 → 2025',
  'blue',
  2
),
(
  'Women''s Cooperative Peru',
  '25 women trained in textile arts now run a profitable cooperative, exporting handicrafts globally and supporting 100+ families.',
  '2018 → 2025',
  'orange',
  3
),
(
  'Reforestation Uganda',
  '500 acres of degraded land restored with 250,000 trees planted, providing income for 200 families through sustainable forestry.',
  '2016 → 2025',
  'green',
  4
);

-- Insert default CTA
INSERT INTO impact_cta (
  title,
  description,
  primary_button_text,
  primary_button_href,
  secondary_button_text,
  secondary_button_href
) VALUES (
  'Your Support Creates This Impact',
  'Every donation, every volunteer hour, every act of support contributes to these life-changing results.',
  'Make a Donation',
  '/donate',
  'Volunteer With Us',
  '/volunteer'
);
