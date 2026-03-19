-- Create metrics table
CREATE TABLE IF NOT EXISTS metrics (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  value TEXT NOT NULL,
  suffix TEXT,
  label TEXT NOT NULL,
  icon_name TEXT NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

-- Enable RLS
ALTER TABLE metrics ENABLE ROW LEVEL SECURITY;

-- Policy: Everyone can read metrics
CREATE POLICY "Anyone can view metrics"
  ON metrics
  FOR SELECT
  USING (true);

-- Policy: Only authenticated users can update metrics
CREATE POLICY "Authenticated users can update metrics"
  ON metrics
  FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- Policy: Only authenticated users can insert metrics
CREATE POLICY "Authenticated users can insert metrics"
  ON metrics
  FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- Policy: Only authenticated users can delete metrics
CREATE POLICY "Authenticated users can delete metrics"
  ON metrics
  FOR DELETE
  USING (auth.role() = 'authenticated');

-- Insert default metrics
INSERT INTO metrics (value, suffix, label, icon_name, display_order) VALUES
  ('50K', '+', 'Lives Impacted', 'users', 1),
  ('120', '+', 'Active Programs', 'document', 2),
  ('35', '', 'Countries', 'globe', 3),
  ('5K', '+', 'Volunteers', 'heart', 4);
