-- Optional Khmer copy for news / resources article cards and editors
ALTER TABLE news_stories
  ADD COLUMN IF NOT EXISTS title_km TEXT,
  ADD COLUMN IF NOT EXISTS excerpt_km TEXT,
  ADD COLUMN IF NOT EXISTS description_km TEXT,
  ADD COLUMN IF NOT EXISTS badge_km TEXT,
  ADD COLUMN IF NOT EXISTS author_km TEXT,
  ADD COLUMN IF NOT EXISTS read_time_km TEXT;

COMMENT ON COLUMN news_stories.title_km IS 'Optional Khmer title; shown when site language is Khmer if set';
COMMENT ON COLUMN news_stories.excerpt_km IS 'Optional Khmer short preview; shown when site language is Khmer if set';
COMMENT ON COLUMN news_stories.description_km IS 'Optional Khmer full description';
COMMENT ON COLUMN news_stories.badge_km IS 'Optional Khmer date/badge line';
COMMENT ON COLUMN news_stories.author_km IS 'Optional Khmer author line';
COMMENT ON COLUMN news_stories.read_time_km IS 'Optional Khmer read-time label';
