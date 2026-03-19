-- Create team_members table
CREATE TABLE IF NOT EXISTS team_members (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  bio TEXT NOT NULL,
  image TEXT,
  linkedin TEXT,
  twitter TEXT,
  email TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

-- Enable RLS
ALTER TABLE team_members ENABLE ROW LEVEL SECURITY;

-- Policy: Everyone can read team members
CREATE POLICY "Anyone can view team members"
  ON team_members
  FOR SELECT
  USING (true);

-- Policy: Only authenticated users can insert team members
CREATE POLICY "Authenticated users can insert team members"
  ON team_members
  FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- Policy: Only authenticated users can update team members
CREATE POLICY "Authenticated users can update team members"
  ON team_members
  FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- Policy: Only authenticated users can delete team members
CREATE POLICY "Authenticated users can delete team members"
  ON team_members
  FOR DELETE
  USING (auth.role() = 'authenticated');

-- Insert default team members
INSERT INTO team_members (name, role, bio, linkedin, twitter, email, display_order) VALUES
('Sarah Johnson', 'Executive Director', '20+ years in international development and humanitarian work', '#', '#', 'sarah@ngoimpact.org', 1),
('Michael Chen', 'Programs Director', 'Expert in sustainable development and community engagement', '#', '#', 'michael@ngoimpact.org', 2),
('Amina Patel', 'Finance Director', 'Former CFO at global non-profits, ensuring financial transparency', '#', NULL, 'amina@ngoimpact.org', 3),
('David Martinez', 'Communications Director', 'Award-winning journalist and storyteller amplifying impact stories', '#', '#', 'david@ngoimpact.org', 4),
('Fatima Okafor', 'Regional Director - Africa', 'Leading grassroots initiatives across 15 African nations', '#', NULL, 'fatima@ngoimpact.org', 5),
('James Williams', 'Regional Director - Asia Pacific', 'Building partnerships and scaling programs in 12 countries', '#', NULL, 'james@ngoimpact.org', 6);
