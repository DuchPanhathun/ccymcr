-- Multiple photos in the past-event collage (JSON array of public image URLs)
ALTER TABLE events ADD COLUMN IF NOT EXISTS collage_image_urls JSONB DEFAULT '[]'::jsonb;

UPDATE events
SET collage_image_urls = jsonb_build_array(trim(collage_image_url))
WHERE collage_image_url IS NOT NULL
  AND trim(collage_image_url) <> ''
  AND (
    collage_image_urls IS NULL
    OR collage_image_urls = '[]'::jsonb
    OR jsonb_array_length(collage_image_urls) = 0
  );
