-- Optional narrative goal and a second image (e.g. collage / wide detail photo) for events
ALTER TABLE events ADD COLUMN IF NOT EXISTS goal TEXT;
ALTER TABLE events ADD COLUMN IF NOT EXISTS collage_image_url TEXT;
