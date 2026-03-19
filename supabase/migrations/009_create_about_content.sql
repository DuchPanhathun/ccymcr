-- Create about_content table for the "Our Story" section
CREATE TABLE IF NOT EXISTS about_content (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  story_eyebrow TEXT NOT NULL,
  story_title TEXT NOT NULL,
  story_paragraph_1 TEXT NOT NULL,
  story_paragraph_2 TEXT NOT NULL,
  story_paragraph_3 TEXT NOT NULL,
  approach_title TEXT NOT NULL,
  approach_description TEXT NOT NULL,
  values_title TEXT NOT NULL,
  values_description TEXT NOT NULL,
  impact_title TEXT NOT NULL,
  impact_description TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

-- Enable RLS
ALTER TABLE about_content ENABLE ROW LEVEL SECURITY;

-- Policy: Everyone can read about content
CREATE POLICY "Anyone can view about content"
  ON about_content
  FOR SELECT
  USING (true);

-- Policy: Only authenticated users can update about content
CREATE POLICY "Authenticated users can update about content"
  ON about_content
  FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- Policy: Only authenticated users can insert about content
CREATE POLICY "Authenticated users can insert about content"
  ON about_content
  FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- Insert default about content
INSERT INTO about_content (
  story_eyebrow,
  story_title,
  story_paragraph_1,
  story_paragraph_2,
  story_paragraph_3,
  approach_title,
  approach_description,
  values_title,
  values_description,
  impact_title,
  impact_description
) VALUES (
  'Our Story',
  'Building a Better Future Together',
  'Founded in 2005, NGO Impact began with a simple mission: to empower communities through sustainable programs that address the root causes of poverty and inequality.',
  'What started as a small education initiative in rural Kenya has grown into a global movement, working across 35 countries with over 5,000 dedicated volunteers and staff members.',
  'Our approach is built on partnership and respect. We work alongside local communities, listening to their needs and co-creating solutions that are culturally appropriate, environmentally sustainable, and economically viable.',
  'Our Approach',
  'Community-driven solutions that respect local knowledge and culture while bringing proven methodologies and resources.',
  'Our Values',
  'Integrity, transparency, respect, sustainability, and empowerment guide every decision we make and every program we implement.',
  'Our Impact',
  'Over 50,000 lives directly impacted through 120+ active programs, with ripple effects reaching millions more in communities worldwide.'
);
