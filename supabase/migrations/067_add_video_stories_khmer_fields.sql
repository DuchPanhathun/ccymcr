ALTER TABLE video_stories
  ADD COLUMN IF NOT EXISTS title_km TEXT,
  ADD COLUMN IF NOT EXISTS duration_km TEXT;

COMMENT ON COLUMN video_stories.title_km IS 'Optional Khmer title; shown when site language is Khmer if set';
COMMENT ON COLUMN video_stories.duration_km IS 'Optional Khmer duration label; shown when site language is Khmer if set';
