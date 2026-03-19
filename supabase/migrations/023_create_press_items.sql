-- Create press_items table
CREATE TABLE IF NOT EXISTS press_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  outlet TEXT NOT NULL,
  title TEXT NOT NULL,
  date TEXT NOT NULL,
  link TEXT NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

-- Enable RLS
ALTER TABLE press_items ENABLE ROW LEVEL SECURITY;

-- Policy: Everyone can read press items
CREATE POLICY "Anyone can view press items"
  ON press_items
  FOR SELECT
  USING (true);

-- Policy: Only authenticated users can insert press items
CREATE POLICY "Authenticated users can insert press items"
  ON press_items
  FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- Policy: Only authenticated users can update press items
CREATE POLICY "Authenticated users can update press items"
  ON press_items
  FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- Policy: Only authenticated users can delete press items
CREATE POLICY "Authenticated users can delete press items"
  ON press_items
  FOR DELETE
  USING (auth.role() = 'authenticated');

-- Insert default press items
INSERT INTO press_items (outlet, title, date, link, display_order) VALUES
  ('Global Development Journal', 'NGO Impact Ranked Top 10 for Transparency', 'March 2026', '#', 1),
  ('International Herald', 'How One Organization is Transforming Education in Rural Africa', 'February 2026', '#', 2),
  ('Philanthropy Today', 'Microfinance Programs Show 85% Success Rate', 'January 2026', '#', 3),
  ('Tech for Good Magazine', 'Digital Literacy Programs Bridge the Technology Gap', 'December 2025', '#', 4);
