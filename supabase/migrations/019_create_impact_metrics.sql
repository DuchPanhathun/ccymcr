-- Create impact_metrics_heading table
CREATE TABLE IF NOT EXISTS impact_metrics_heading (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  eyebrow TEXT NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

-- Create impact_top_metrics table (for the top 4 metrics with icons)
CREATE TABLE IF NOT EXISTS impact_top_metrics (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  value TEXT NOT NULL,
  suffix TEXT,
  label TEXT NOT NULL,
  icon_name TEXT NOT NULL,
  display_order INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

-- Create impact_detail_cards table (for the detailed impact cards)
CREATE TABLE IF NOT EXISTS impact_detail_cards (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  value TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  color_theme TEXT NOT NULL,
  display_order INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

-- Enable RLS
ALTER TABLE impact_metrics_heading ENABLE ROW LEVEL SECURITY;
ALTER TABLE impact_top_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE impact_detail_cards ENABLE ROW LEVEL SECURITY;

-- Policies for impact_metrics_heading
CREATE POLICY "Anyone can view impact metrics heading"
  ON impact_metrics_heading
  FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can update impact metrics heading"
  ON impact_metrics_heading
  FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can insert impact metrics heading"
  ON impact_metrics_heading
  FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- Policies for impact_top_metrics
CREATE POLICY "Anyone can view impact top metrics"
  ON impact_top_metrics
  FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can update impact top metrics"
  ON impact_top_metrics
  FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can insert impact top metrics"
  ON impact_top_metrics
  FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can delete impact top metrics"
  ON impact_top_metrics
  FOR DELETE
  USING (auth.role() = 'authenticated');

-- Policies for impact_detail_cards
CREATE POLICY "Anyone can view impact detail cards"
  ON impact_detail_cards
  FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can update impact detail cards"
  ON impact_detail_cards
  FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can insert impact detail cards"
  ON impact_detail_cards
  FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can delete impact detail cards"
  ON impact_detail_cards
  FOR DELETE
  USING (auth.role() = 'authenticated');

-- Insert default heading
INSERT INTO impact_metrics_heading (eyebrow, title, subtitle) VALUES (
  'By The Numbers',
  'Global Impact Metrics',
  'Our progress toward a better world.'
);

-- Insert default top metrics
INSERT INTO impact_top_metrics (value, suffix, label, icon_name, display_order) VALUES
('50K', '+', 'Lives Directly Impacted', 'users', 1),
('120', '+', 'Active Programs', 'document', 2),
('35', NULL, 'Countries Served', 'globe', 3),
('5K', '+', 'Active Volunteers', 'heart', 4);

-- Insert default detail cards
INSERT INTO impact_detail_cards (value, title, description, color_theme, display_order) VALUES
(
  '12,000+',
  'Students Educated',
  'Children gaining access to quality education through our schools, scholarships, and teacher training programs.',
  'primary',
  1
),
(
  '25,000+',
  'Patients Treated',
  'Medical services delivered through mobile clinics, vaccination drives, and health awareness campaigns.',
  'secondary-blue',
  2
),
(
  '50,000+',
  'Access to Clean Water',
  'Families now have safe drinking water through wells, purification systems, and sanitation facilities.',
  'secondary-green',
  3
),
(
  '8,000+',
  'Women Empowered',
  'Women receiving vocational training, microfinance support, and leadership development opportunities.',
  'secondary-orange',
  4
),
(
  '100K+',
  'Emergency Relief Recipients',
  'People supported during natural disasters and humanitarian crises with food, shelter, and medical care.',
  'primary',
  5
),
(
  '2M+',
  'Trees Planted',
  'Environmental restoration through reforestation and climate change adaptation programs.',
  'secondary-green',
  6
);
