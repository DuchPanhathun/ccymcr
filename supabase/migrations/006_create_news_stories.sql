-- Create news_stories table
CREATE TABLE IF NOT EXISTS news_stories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  badge TEXT NOT NULL,
  badge_color TEXT NOT NULL,
  link TEXT NOT NULL,
  image_url TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

-- Enable RLS
ALTER TABLE news_stories ENABLE ROW LEVEL SECURITY;

-- Policy: Everyone can read news stories
CREATE POLICY "Anyone can view news_stories"
  ON news_stories
  FOR SELECT
  USING (true);

-- Policy: Only authenticated users can update news stories
CREATE POLICY "Authenticated users can update news_stories"
  ON news_stories
  FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- Policy: Only authenticated users can insert news stories
CREATE POLICY "Authenticated users can insert news_stories"
  ON news_stories
  FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- Policy: Only authenticated users can delete news stories
CREATE POLICY "Authenticated users can delete news_stories"
  ON news_stories
  FOR DELETE
  USING (auth.role() = 'authenticated');

-- Insert default news stories
INSERT INTO news_stories (title, description, badge, badge_color, link, display_order) VALUES
  ('New School Opens in Rural Kenya', 'Thanks to our donors, 300 children now have access to quality education in their community.', 'March 15, 2026', 'blue', '/news/kenya-school', 1),
  ('Clean Water for 5,000 Families', 'Our latest well installation project brings safe drinking water to remote villages in Bangladesh.', 'March 10, 2026', 'blue', '/news/bangladesh-water', 2),
  ('Women''s Co-op Success Story', 'Meet the entrepreneurs who tripled their income through our microfinance and training programs.', 'March 5, 2026', 'blue', '/news/womens-coop', 3);
