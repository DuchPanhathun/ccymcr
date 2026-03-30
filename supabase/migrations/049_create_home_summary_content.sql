-- Create home_summary_content table
CREATE TABLE IF NOT EXISTS home_summary_content (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  history_summary TEXT NOT NULL,
  mission_summary TEXT NOT NULL,
  vision_summary TEXT NOT NULL,
  core_values_summary TEXT NOT NULL,
  image TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
  updated_by UUID REFERENCES auth.users(id)
);

-- Enable Row Level Security
ALTER TABLE home_summary_content ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can view the content
CREATE POLICY "Anyone can view home summary content"
  ON home_summary_content
  FOR SELECT
  TO public
  USING (true);

-- Policy: Only authenticated users can update
CREATE POLICY "Authenticated users can update home summary content"
  ON home_summary_content
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Insert default content
INSERT INTO home_summary_content (
  history_summary,
  mission_summary,
  vision_summary,
  core_values_summary
) VALUES (
  'CCYMCR began as a small community effort and has grown into a trusted local organization committed to supporting youth and families. Over the years we have expanded our programs, partnered with local schools and volunteers, and adapted to the community''s changing needs.',
  'We empower children and youth through education, skills training, and community development programs. Our mission is to create opportunities for young people to reach their full potential and build better futures for themselves and their communities.',
  'We envision a Cambodia where every child and youth has access to quality education, safe environments, and opportunities to thrive. We believe in creating lasting change through community partnership and sustainable development.',
  'Our core values guide everything we do: Integrity, Compassion, Empowerment, Excellence, and Community. These principles drive our commitment to making a meaningful difference in the lives of young people across Cambodia.'
);
