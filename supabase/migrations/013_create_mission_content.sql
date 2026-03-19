-- Create mission_content table
CREATE TABLE IF NOT EXISTS mission_content (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  mission_eyebrow TEXT NOT NULL,
  mission_title TEXT NOT NULL,
  mission_paragraph_1 TEXT NOT NULL,
  mission_paragraph_2 TEXT NOT NULL,
  vision_eyebrow TEXT NOT NULL,
  vision_title TEXT NOT NULL,
  vision_paragraph_1 TEXT NOT NULL,
  vision_paragraph_2 TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

-- Enable RLS
ALTER TABLE mission_content ENABLE ROW LEVEL SECURITY;

-- Policy: Everyone can read mission content
CREATE POLICY "Anyone can view mission content"
  ON mission_content
  FOR SELECT
  USING (true);

-- Policy: Only authenticated users can update mission content
CREATE POLICY "Authenticated users can update mission content"
  ON mission_content
  FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- Policy: Only authenticated users can insert mission content
CREATE POLICY "Authenticated users can insert mission content"
  ON mission_content
  FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- Insert default mission content
INSERT INTO mission_content (
  mission_eyebrow,
  mission_title,
  mission_paragraph_1,
  mission_paragraph_2,
  vision_eyebrow,
  vision_title,
  vision_paragraph_1,
  vision_paragraph_2
) VALUES (
  'Our Mission',
  'Empowering Communities Through Action',
  'We work alongside local communities to address the root causes of poverty and inequality through sustainable, community-driven programs in education, healthcare, water access, and economic empowerment.',
  'Our mission is to provide resources, training, and support that enable communities to build their own solutions and create lasting change that benefits current and future generations.',
  'Our Vision',
  'A World of Opportunity for All',
  'We envision a world where poverty and inequality are relics of the past, where every child has access to quality education, every family has clean water and healthcare, and every community has the tools to build a prosperous future.',
  'A world where local leaders are empowered to drive change, where innovation meets tradition, and where sustainable development creates opportunities for generations to come.'
);
