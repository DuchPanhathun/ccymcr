-- Create gallery_items table
CREATE TABLE IF NOT EXISTS gallery_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  caption TEXT NOT NULL,
  category TEXT NOT NULL,
  image_url TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

-- Enable RLS
ALTER TABLE gallery_items ENABLE ROW LEVEL SECURITY;

-- Policy: Everyone can read
CREATE POLICY "Anyone can view gallery items"
  ON gallery_items
  FOR SELECT
  USING (true);

-- Policy: Only authenticated users can insert
CREATE POLICY "Authenticated users can insert gallery items"
  ON gallery_items
  FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- Policy: Only authenticated users can update
CREATE POLICY "Authenticated users can update gallery items"
  ON gallery_items
  FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- Policy: Only authenticated users can delete
CREATE POLICY "Authenticated users can delete gallery items"
  ON gallery_items
  FOR DELETE
  USING (auth.role() = 'authenticated');

-- Insert sample gallery items
INSERT INTO gallery_items (caption, category, display_order) VALUES
  ('Students in newly built classroom', 'education', 1),
  ('Children reading at library', 'education', 2),
  ('Community health clinic opening', 'healthcare', 3),
  ('Medical supplies distribution', 'healthcare', 4),
  ('Clean water well installation', 'water', 5),
  ('Water filtration system', 'water', 6),
  ('Community garden project', 'community', 7),
  ('Women''s empowerment workshop', 'community', 8),
  ('Annual gala fundraiser', 'events', 9),
  ('Volunteer orientation day', 'events', 10),
  ('School renovation completed', 'education', 11),
  ('Healthcare worker training', 'healthcare', 12);
