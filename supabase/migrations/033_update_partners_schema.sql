-- Drop old tables that are no longer needed
DROP TABLE IF EXISTS partner_tiers CASCADE;
DROP TABLE IF EXISTS institutional_partners CASCADE;

-- Clear existing data from partners table
TRUNCATE TABLE partners CASCADE;

-- Drop and recreate partners table with new structure
DROP TABLE IF EXISTS partners;
CREATE TABLE partners (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  logo_url TEXT,
  row_number INTEGER NOT NULL CHECK (row_number IN (1, 2)),
  display_order INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

-- Enable RLS
ALTER TABLE partners ENABLE ROW LEVEL SECURITY;

-- Recreate policies for partners
CREATE POLICY "Anyone can view partners"
  ON partners
  FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can manage partners"
  ON partners
  FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- Update partners_heading table structure
ALTER TABLE partners_heading DROP COLUMN IF EXISTS corporate_eyebrow CASCADE;
ALTER TABLE partners_heading DROP COLUMN IF EXISTS corporate_title CASCADE;
ALTER TABLE partners_heading DROP COLUMN IF EXISTS corporate_subtitle CASCADE;
ALTER TABLE partners_heading DROP COLUMN IF EXISTS institutional_eyebrow CASCADE;
ALTER TABLE partners_heading DROP COLUMN IF EXISTS institutional_title CASCADE;
ALTER TABLE partners_heading DROP COLUMN IF EXISTS institutional_subtitle CASCADE;

ALTER TABLE partners_heading ADD COLUMN IF NOT EXISTS title TEXT NOT NULL DEFAULT 'Our Partners & Supporters';
ALTER TABLE partners_heading ADD COLUMN IF NOT EXISTS subtitle TEXT NOT NULL DEFAULT 'We are grateful to work alongside these organizations.';

-- Update the heading data
UPDATE partners_heading SET
  title = 'Our Partners & Supporters',
  subtitle = 'We are grateful to work alongside these organizations who share our commitment to empowering children and youth in Cambodia.',
  updated_at = NOW()
WHERE id = (SELECT id FROM partners_heading ORDER BY created_at DESC LIMIT 1);

-- Insert partners for row 1 (scrolls left to right)
INSERT INTO partners (name, logo_url, row_number, display_order) VALUES
('ChildFund', '', 1, 1),
('Child Rights Coalition Asia', '', 1, 2),
('International Justice Mission', '', 1, 3),
('UNICEF', '', 1, 4),
('Plan International', '', 1, 5),
('Save the Children', '', 1, 6);

-- Insert members for row 2 (scrolls right to left)
INSERT INTO partners (name, logo_url, row_number, display_order) VALUES
('CCPCR', '', 2, 1),
('Child Safe Network', '', 2, 2),
('Plan International', '', 2, 3),
('VBNK', '', 2, 4),
('Friends International', '', 2, 5),
('Ponleu Khmer', '', 2, 6),
('Khmer Youth Association', '', 2, 7);
