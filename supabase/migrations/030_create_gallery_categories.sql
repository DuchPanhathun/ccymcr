-- Create gallery_categories table
CREATE TABLE IF NOT EXISTS gallery_categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  category_id TEXT NOT NULL UNIQUE,
  label TEXT NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

-- Enable RLS
ALTER TABLE gallery_categories ENABLE ROW LEVEL SECURITY;

-- Policy: Everyone can read
CREATE POLICY "Anyone can view gallery categories"
  ON gallery_categories
  FOR SELECT
  USING (true);

-- Policy: Only authenticated users can insert
CREATE POLICY "Authenticated users can insert gallery categories"
  ON gallery_categories
  FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- Policy: Only authenticated users can update
CREATE POLICY "Authenticated users can update gallery categories"
  ON gallery_categories
  FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- Policy: Only authenticated users can delete
CREATE POLICY "Authenticated users can delete gallery categories"
  ON gallery_categories
  FOR DELETE
  USING (auth.role() = 'authenticated');

-- Insert default categories
INSERT INTO gallery_categories (category_id, label, display_order) VALUES
  ('all', 'All', 1),
  ('education', 'Education', 2),
  ('healthcare', 'Healthcare', 3),
  ('water', 'Water Projects', 4),
  ('community', 'Community', 5),
  ('events', 'Events', 6);
