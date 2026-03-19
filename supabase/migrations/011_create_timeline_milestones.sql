-- Create timeline_milestones table
CREATE TABLE IF NOT EXISTS timeline_milestones (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  year TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

-- Enable RLS
ALTER TABLE timeline_milestones ENABLE ROW LEVEL SECURITY;

-- Policy: Everyone can read timeline milestones
CREATE POLICY "Anyone can view timeline milestones"
  ON timeline_milestones
  FOR SELECT
  USING (true);

-- Policy: Only authenticated users can insert timeline milestones
CREATE POLICY "Authenticated users can insert timeline milestones"
  ON timeline_milestones
  FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- Policy: Only authenticated users can update timeline milestones
CREATE POLICY "Authenticated users can update timeline milestones"
  ON timeline_milestones
  FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- Policy: Only authenticated users can delete timeline milestones
CREATE POLICY "Authenticated users can delete timeline milestones"
  ON timeline_milestones
  FOR DELETE
  USING (auth.role() = 'authenticated');

-- Insert default timeline milestones
INSERT INTO timeline_milestones (year, title, description, display_order) VALUES
('2005', 'Founded', 'Started with one school in rural Kenya serving 50 students', 1),
('2010', 'Expanded Globally', 'Launched programs in 5 countries across Africa and Asia', 2),
('2015', '10,000 Lives', 'Reached milestone of 10,000 lives directly impacted', 3),
('2020', 'COVID Response', 'Mobilized emergency relief for pandemic-affected communities', 4),
('2025', '50,000+ Impact', 'Celebrated 50,000+ lives transformed across 35 countries', 5),
('2026', 'Looking Forward', 'Ambitious plans to double our reach by 2030', 6);
