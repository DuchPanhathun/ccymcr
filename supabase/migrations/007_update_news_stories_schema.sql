-- Add additional fields to news_stories table for the news page
ALTER TABLE news_stories 
ADD COLUMN IF NOT EXISTS author TEXT,
ADD COLUMN IF NOT EXISTS read_time TEXT,
ADD COLUMN IF NOT EXISTS featured BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS excerpt TEXT,
ADD COLUMN IF NOT EXISTS category TEXT;

-- Update existing news stories with default values
UPDATE news_stories SET 
  author = 'NGO Impact Team',
  read_time = '5 min read',
  featured = false,
  excerpt = description,
  category = 'news'
WHERE author IS NULL;

-- Update first 3 stories to be featured
UPDATE news_stories 
SET featured = true 
WHERE id IN (
  SELECT id FROM news_stories 
  ORDER BY created_at DESC 
  LIMIT 3
);
