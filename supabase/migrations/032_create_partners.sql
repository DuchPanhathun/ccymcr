-- Create partners_heading table for the section headings
CREATE TABLE IF NOT EXISTS partners_heading (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  corporate_eyebrow TEXT NOT NULL,
  corporate_title TEXT NOT NULL,
  corporate_subtitle TEXT NOT NULL,
  institutional_eyebrow TEXT NOT NULL,
  institutional_title TEXT NOT NULL,
  institutional_subtitle TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

-- Create partner_tiers table for the different partnership levels
CREATE TABLE IF NOT EXISTS partner_tiers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  tier_name TEXT NOT NULL,
  description TEXT NOT NULL,
  emoji TEXT NOT NULL,
  tier_order INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

-- Create partners table for corporate partners
CREATE TABLE IF NOT EXISTS partners (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  tier_id UUID REFERENCES partner_tiers(id) ON DELETE CASCADE,
  display_order INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

-- Create institutional_partners table
CREATE TABLE IF NOT EXISTS institutional_partners (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  display_order INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

-- Enable RLS
ALTER TABLE partners_heading ENABLE ROW LEVEL SECURITY;
ALTER TABLE partner_tiers ENABLE ROW LEVEL SECURITY;
ALTER TABLE partners ENABLE ROW LEVEL SECURITY;
ALTER TABLE institutional_partners ENABLE ROW LEVEL SECURITY;
ALTER TABLE institutional_partners ENABLE ROW LEVEL SECURITY;
ALTER TABLE institutional_partners ENABLE ROW LEVEL SECURITY;
ALTER TABLE institutional_partners ENABLE ROW LEVEL SECURITY;
ALTER TABLE institutional_partners ENABLE ROW LEVEL SECURITY;
ALTER TABLE institutional_partners ENABLE ROW LEVEL SECURITY;

-- Policies for partners_heading
CREATE POLICY "Anyone can view partners heading"
  ON partners_heading
  FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can update partners heading"
  ON partners_heading
  FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can insert partners heading"
  ON partners_heading
  FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- Policies for partner_tiers
CREATE POLICY "Anyone can view partner tiers"
  ON partner_tiers
  FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can manage partner tiers"
  ON partner_tiers
  FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- Policies for partners
CREATE POLICY "Anyone can view partners"
  ON partners
  FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can manage partners"
  ON partners
  FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- Policies for institutional_partners
CREATE POLICY "Anyone can view institutional partners"
  ON institutional_partners
  FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can manage institutional partners"
  ON institutional_partners
  FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- Insert default heading
INSERT INTO partners_heading (
  corporate_eyebrow,
  corporate_title,
  corporate_subtitle,
  institutional_eyebrow,
  institutional_title,
  institutional_subtitle
) VALUES (
  'Corporate Partners',
  'Companies Making a Difference',
  'Organizations committed to social responsibility and global impact.',
  'Institutional Partners',
  'Global Organizations',
  'Collaborating with international institutions for maximum impact.'
);

-- Insert partner tiers
INSERT INTO partner_tiers (tier_name, description, emoji, tier_order) VALUES
('Platinum Partners', '$100,000+ annual contribution', '💎', 1),
('Gold Partners', '$50,000 - $99,999 annual contribution', '🥇', 2),
('Silver Partners', '$25,000 - $49,999 annual contribution', '🥈', 3);

-- Get tier IDs for inserting partners
DO $$
DECLARE
  platinum_id UUID;
  gold_id UUID;
  silver_id UUID;
BEGIN
  SELECT id INTO platinum_id FROM partner_tiers WHERE tier_name = 'Platinum Partners';
  SELECT id INTO gold_id FROM partner_tiers WHERE tier_name = 'Gold Partners';
  SELECT id INTO silver_id FROM partner_tiers WHERE tier_name = 'Silver Partners';

  -- Insert Platinum Partners
  INSERT INTO partners (name, tier_id, display_order) VALUES
  ('Global Tech Corp', platinum_id, 1),
  ('International Foundation', platinum_id, 2),
  ('Healthcare Systems Inc', platinum_id, 3),
  ('Energy Solutions Ltd', platinum_id, 4);

  -- Insert Gold Partners
  INSERT INTO partners (name, tier_id, display_order) VALUES
  ('Regional Bank Group', gold_id, 1),
  ('Manufacturing Alliance', gold_id, 2),
  ('Education Network', gold_id, 3),
  ('Agricultural Co-op', gold_id, 4),
  ('Retail Chain International', gold_id, 5),
  ('Investment Partners LLC', gold_id, 6);

  -- Insert Silver Partners
  INSERT INTO partners (name, tier_id, display_order) VALUES
  ('Local Business Association', silver_id, 1),
  ('Professional Services Firm', silver_id, 2),
  ('Media Group', silver_id, 3),
  ('Transportation Company', silver_id, 4),
  ('Food & Beverage Corp', silver_id, 5),
  ('Construction Partners', silver_id, 6),
  ('Technology Startups Network', silver_id, 7),
  ('Healthcare Providers Group', silver_id, 8);
END $$;

-- Insert institutional partners
INSERT INTO institutional_partners (name, display_order) VALUES
('United Nations Development Programme', 1),
('World Health Organization', 2),
('Regional Development Banks', 3),
('Government Aid Agencies', 4),
('International Education Consortium', 5),
('Global Water Initiative', 6);
