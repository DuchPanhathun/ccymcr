-- Create programs table
CREATE TABLE IF NOT EXISTS programs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  badge TEXT NOT NULL,
  badge_color TEXT NOT NULL,
  link TEXT NOT NULL,
  footer_text TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

-- Enable RLS
ALTER TABLE programs ENABLE ROW LEVEL SECURITY;

-- Policy: Everyone can read programs
CREATE POLICY "Anyone can view programs"
  ON programs
  FOR SELECT
  USING (true);

-- Policy: Only authenticated users can update programs
CREATE POLICY "Authenticated users can update programs"
  ON programs
  FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- Policy: Only authenticated users can insert programs
CREATE POLICY "Authenticated users can insert programs"
  ON programs
  FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- Policy: Only authenticated users can delete programs
CREATE POLICY "Authenticated users can delete programs"
  ON programs
  FOR DELETE
  USING (auth.role() = 'authenticated');

-- Insert default programs
INSERT INTO programs (title, description, badge, badge_color, link, footer_text, display_order) VALUES
  ('Education for All', 'Building schools, training teachers, and providing scholarships to ensure every child has access to quality education.', 'Active', 'green', '/programs/education', '15 Countries', 1),
  ('Healthcare Access', 'Mobile clinics, vaccination drives, and health awareness programs bringing medical care to underserved communities.', 'Active', 'blue', '/programs/healthcare', '22 Countries', 2),
  ('Clean Water Initiative', 'Installing wells, water purification systems, and sanitation facilities to provide safe drinking water.', 'Active', 'primary', '/programs/water', '18 Countries', 3),
  ('Women''s Empowerment', 'Vocational training, microfinance programs, and leadership development for women entrepreneurs.', 'Active', 'orange', '/programs/women', '12 Countries', 4),
  ('Emergency Relief', 'Rapid response to natural disasters and humanitarian crises, providing food, shelter, and medical aid.', 'Urgent', 'red', '/programs/relief', 'Global', 5),
  ('Environmental Conservation', 'Reforestation, renewable energy projects, and climate change adaptation programs for sustainable futures.', 'Active', 'green', '/programs/environment', '20 Countries', 6);
