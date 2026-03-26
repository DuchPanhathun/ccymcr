-- Add background_images column to store multiple background images as JSON array
ALTER TABLE hero_content 
ADD COLUMN IF NOT EXISTS background_images JSONB DEFAULT '[]'::jsonb;

-- Add comment to describe the column
COMMENT ON COLUMN hero_content.background_images IS 'Array of background image URLs for carousel display';

-- Create an index for better performance when querying the JSON array
CREATE INDEX IF NOT EXISTS idx_hero_content_background_images ON hero_content USING GIN (background_images);
