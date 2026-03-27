-- Create network_members table
CREATE TABLE IF NOT EXISTS network_members (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  name_km TEXT,
  description TEXT,
  description_km TEXT,
  vision TEXT,
  vision_km TEXT,
  goals TEXT[],
  goals_km TEXT[],
  target_area TEXT,
  target_area_km TEXT,
  region TEXT NOT NULL,
  category TEXT NOT NULL,
  country TEXT NOT NULL,
  focus TEXT NOT NULL,
  contact_email TEXT NOT NULL,
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create network_member_team table
CREATE TABLE IF NOT EXISTS network_member_team (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  network_member_id UUID NOT NULL REFERENCES network_members(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  name_km TEXT,
  gender TEXT CHECK (gender IN ('male', 'female', 'other')),
  position TEXT NOT NULL,
  position_km TEXT,
  notes TEXT,
  notes_km TEXT,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX idx_network_members_slug ON network_members(slug);
CREATE INDEX idx_network_members_region ON network_members(region);
CREATE INDEX idx_network_members_category ON network_members(category);
CREATE INDEX idx_network_members_country ON network_members(country);
CREATE INDEX idx_network_member_team_member_id ON network_member_team(network_member_id);
CREATE INDEX idx_network_member_team_sort_order ON network_member_team(sort_order);

-- Enable Row Level Security (RLS)
ALTER TABLE network_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE network_member_team ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "Allow public read access to network_members"
  ON network_members FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public read access to network_member_team"
  ON network_member_team FOR SELECT
  TO public
  USING (true);

-- Create policies for authenticated users to insert/update/delete
CREATE POLICY "Allow authenticated users to insert network_members"
  ON network_members FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Allow authenticated users to update network_members"
  ON network_members FOR UPDATE
  TO authenticated
  USING (true);

CREATE POLICY "Allow authenticated users to delete network_members"
  ON network_members FOR DELETE
  TO authenticated
  USING (true);

CREATE POLICY "Allow authenticated users to insert network_member_team"
  ON network_member_team FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Allow authenticated users to update network_member_team"
  ON network_member_team FOR UPDATE
  TO authenticated
  USING (true);

CREATE POLICY "Allow authenticated users to delete network_member_team"
  ON network_member_team FOR DELETE
  TO authenticated
  USING (true);

-- Create function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers to automatically update updated_at
CREATE TRIGGER update_network_members_updated_at
  BEFORE UPDATE ON network_members
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_network_member_team_updated_at
  BEFORE UPDATE ON network_member_team
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Insert sample data (including the example from user)
INSERT INTO network_members (
  slug,
  name,
  name_km,
  description,
  description_km,
  vision,
  vision_km,
  goals,
  goals_km,
  target_area,
  target_area_km,
  region,
  category,
  country,
  focus,
  contact_email,
  image_url
) VALUES
(
  'pak-khlong-youth-club',
  'Pak Khlong Youth Club',
  'ក្លឹបកុមារ វិទ្យាល័យបាក់ខ្លង',
  'Pak Khlong Youth Club is a community-based children''s club with participation from children and youth in the community working together to promote child participation, help children understand their rights, increase courage, provide equal opportunities without discrimination, and raise issues that children face and work together to find solutions.',
  'ក្លឹបកុមារវិទ្យាល័យប៉ាក់ខ្លង ជាក្លឹបកុមារក្នុងសហគមន៍ ដែលមានការចូលរួមពីកុមារ និងយុវជនក្នុងសហគមន៍ រួមគ្នាដើម្បីលើកកម្ពស់ការចូលរួមរបស់កុមារ ឲកុមារយល់ច្បាស់ពីសិទ្ធិរបស់ខ្លួន បង្កើនភាពក្លាហាន ផ្តល់ឱកាសស្មើគ្នា មិនរើសអើង និងលើក បញ្ហាដែលកុមារជួបប្រទះហើយរួមគ្នារកដំណោះស្រាយ។',
  'We want to see children in the community understand their rights, have opportunities to participate in social work and express their opinions publicly.',
  'ចង់ឃើញកុមារនៅក្នុងសហគមន៍យល់ដឹងអំពីសិទ្ធរបស់ពួកគេ មានឱកាសនៅក្នុងការចូលរួមការងារសង្គម និងបញ្ចេញមតិរបស់ពួកគេជាសាធារណៈ។',
  ARRAY['Promote children''s rights in the community', 'Promote children''s active participation in community social activities', 'Participate in social activities with the commune and school'],
  ARRAY['លើកកម្ពស់សិទ្ធកុមារក្នុងសហគមន៍', 'លើកកម្ពស់ការចូលរួមសកម្មភាពសង្គមរបស់កុមារក្នុងសហគមន៍', 'ចូលរួមសកម្មភាពសង្គមជាមួយឃុំ និងសាលារៀន'],
  'Pak Khlong Commune, Mondul Seima District, Koh Kong Province',
  'ឃុំប៉ាក់ខ្លង ស្រុកមណ្ឌសីមា ខេត្តកោះកុង',
  'Asia',
  'Youth Development',
  'Cambodia',
  'Child rights, youth participation, community engagement',
  'pakkhlong.youth@example.org',
  NULL
),
(
  'community-health-initiative-kenya',
  'Community Health Initiative Kenya',
  NULL,
  'Working to improve healthcare access in rural Kenya through mobile clinics and community health programs.',
  NULL,
  'A healthy Kenya where every person has access to quality healthcare regardless of their location.',
  NULL,
  ARRAY['Expand mobile clinic coverage', 'Train community health workers', 'Improve maternal health outcomes'],
  NULL,
  'Rural areas of Kiambu County, Kenya',
  NULL,
  'Africa',
  'Healthcare',
  'Kenya',
  'Rural healthcare delivery, maternal health',
  'contact@chik.org',
  NULL
),
(
  'education-first-bangladesh',
  'Education First Bangladesh',
  NULL,
  'Dedicated to improving primary education quality and teacher training in underserved communities.',
  NULL,
  'Quality education for every child in Bangladesh.',
  NULL,
  ARRAY['Improve teacher training programs', 'Increase school enrollment', 'Enhance learning outcomes'],
  NULL,
  'Chittagong Division, Bangladesh',
  NULL,
  'Asia',
  'Education',
  'Bangladesh',
  'Primary education, teacher training',
  'info@edfirstbd.org',
  NULL
);

-- Insert team members for Pak Khlong Youth Club
INSERT INTO network_member_team (network_member_id, name, name_km, gender, position, position_km, sort_order)
SELECT 
  id,
  'Thy Rothana',
  'ថៃ រតនា',
  'female',
  'President',
  'ប្រធាន',
  1
FROM network_members WHERE slug = 'pak-khlong-youth-club';

INSERT INTO network_member_team (network_member_id, name, name_km, gender, position, position_km, sort_order)
SELECT 
  id,
  'San Puthyrathath',
  'សន ពុធរ៉ាថាត់',
  'male',
  'Vice President',
  'អនុប្រធាន',
  2
FROM network_members WHERE slug = 'pak-khlong-youth-club';

INSERT INTO network_member_team (network_member_id, name, name_km, gender, position, position_km, sort_order)
SELECT 
  id,
  'Heng Botha',
  'ហេង បូតា',
  'female',
  'Secretary',
  'លេខា',
  3
FROM network_members WHERE slug = 'pak-khlong-youth-club';

INSERT INTO network_member_team (network_member_id, name, name_km, gender, position, position_km, sort_order)
SELECT 
  id,
  'Try Nongtan',
  'ទ្រី ណងតាន',
  'female',
  'Treasurer',
  'ហិរញ្ញិក',
  4
FROM network_members WHERE slug = 'pak-khlong-youth-club';
