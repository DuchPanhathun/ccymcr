-- Add hero_image column to hero_content table
ALTER TABLE hero_content 
ADD COLUMN IF NOT EXISTS hero_image TEXT;

-- Add comment to describe the column
COMMENT ON COLUMN hero_content.hero_image IS 'URL of the hero image displayed alongside hero content';
