-- Create program_categories table
CREATE TABLE IF NOT EXISTS program_categories (
  id TEXT PRIMARY KEY,
  label TEXT NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

-- Enable RLS
ALTER TABLE program_categories ENABLE ROW LEVEL SECURITY;

-- Policy: Everyone can read categories
CREATE POLICY "Anyone can view program_categories"
  ON program_categories
  FOR SELECT
  USING (true);

-- Policy: Only authenticated users can update categories
CREATE POLICY "Authenticated users can update program_categories"
  ON program_categories
  FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- Policy: Only authenticated users can insert categories
CREATE POLICY "Authenticated users can insert program_categories"
  ON program_categories
  FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- Policy: Only authenticated users can delete categories
CREATE POLICY "Authenticated users can delete program_categories"
  ON program_categories
  FOR DELETE
  USING (auth.role() = 'authenticated');

-- Insert default categories
INSERT INTO program_categories (id, label, display_order) VALUES
  ('all', 'All Programs', 0),
  ('education', 'Education', 1),
  ('health', 'Healthcare', 2),
  ('water', 'Water & Sanitation', 3),
  ('economic', 'Economic Development', 4),
  ('relief', 'Emergency Relief', 5),
  ('environment', 'Environment', 6);
