-- Create core_values_heading table for the section heading
CREATE TABLE IF NOT EXISTS core_values_heading (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  eyebrow TEXT NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

-- Create core_values table for individual value cards
CREATE TABLE IF NOT EXISTS core_values (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  icon_name TEXT NOT NULL,
  color_theme TEXT NOT NULL,
  display_order INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

-- Enable RLS
ALTER TABLE core_values_heading ENABLE ROW LEVEL SECURITY;
ALTER TABLE core_values ENABLE ROW LEVEL SECURITY;

-- Policies for core_values_heading
CREATE POLICY "Anyone can view core values heading"
  ON core_values_heading
  FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can update core values heading"
  ON core_values_heading
  FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can insert core values heading"
  ON core_values_heading
  FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- Policies for core_values
CREATE POLICY "Anyone can view core values"
  ON core_values
  FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can update core values"
  ON core_values
  FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can insert core values"
  ON core_values
  FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can delete core values"
  ON core_values
  FOR DELETE
  USING (auth.role() = 'authenticated');

-- Insert default heading
INSERT INTO core_values_heading (
  eyebrow,
  title,
  subtitle
) VALUES (
  'Core Values',
  'What Guides Our Work',
  'Our values shape every decision we make and every program we implement.'
);

-- Insert default values
INSERT INTO core_values (title, description, icon_name, color_theme, display_order) VALUES
(
  'Integrity',
  'We operate with complete transparency and accountability, ensuring every donation is used effectively and every promise is kept.',
  'shield',
  'primary',
  1
),
(
  'Respect',
  'We honor local cultures, traditions, and knowledge, working as partners rather than imposing external solutions.',
  'heart',
  'secondary-green',
  2
),
(
  'Empowerment',
  'We provide tools and training that enable communities to solve their own challenges and build sustainable futures.',
  'lightning',
  'secondary-blue',
  3
),
(
  'Sustainability',
  'Every program is designed for long-term impact, considering environmental, economic, and social sustainability.',
  'globe',
  'secondary-orange',
  4
),
(
  'Collaboration',
  'We build strong partnerships with local organizations, governments, and international allies to maximize impact.',
  'users',
  'primary',
  5
),
(
  'Excellence',
  'We strive for the highest standards in everything we do, continuously learning and improving our approaches.',
  'check-circle',
  'secondary-green',
  6
);
