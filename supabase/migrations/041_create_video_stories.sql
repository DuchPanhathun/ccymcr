-- Create video_stories table
CREATE TABLE IF NOT EXISTS video_stories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  youtube_url TEXT NOT NULL,
  duration TEXT NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

-- Enable RLS
ALTER TABLE video_stories ENABLE ROW LEVEL SECURITY;

-- Policy: Everyone can read video stories
CREATE POLICY "Anyone can view video_stories"
  ON video_stories
  FOR SELECT
  USING (true);

-- Policy: Only authenticated users can update video stories
CREATE POLICY "Authenticated users can update video_stories"
  ON video_stories
  FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- Policy: Only authenticated users can insert video stories
CREATE POLICY "Authenticated users can insert video_stories"
  ON video_stories
  FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- Policy: Only authenticated users can delete video stories
CREATE POLICY "Authenticated users can delete video_stories"
  ON video_stories
  FOR DELETE
  USING (auth.role() = 'authenticated');

-- Insert default video stories
INSERT INTO video_stories (title, youtube_url, duration, display_order) VALUES
  ('A Day at Our School in Kenya', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', '4:32', 1),
  ('Mobile Clinic Journey', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', '6:15', 2),
  ('Clean Water Transforms Village', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', '3:45', 3),
  ('Women Entrepreneurs Success', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', '5:20', 4),
  ('Volunteer Testimonials', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', '7:10', 5),
  ('2025 Year in Review', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', '8:45', 6);
