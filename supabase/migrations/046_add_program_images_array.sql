-- Change program image from single text to array of text URLs for carousel support
-- First, migrate existing single image data to the array format
ALTER TABLE programs 
ADD COLUMN IF NOT EXISTS images TEXT[];

-- Migrate existing image data to the images array (if image exists)
UPDATE programs 
SET images = ARRAY[image]
WHERE image IS NOT NULL AND image != '';

-- Keep the old image column for now (can be dropped in a future migration if needed)
-- This allows for a safer transition

-- Add a comment to describe the new column
COMMENT ON COLUMN programs.images IS 'Array of image URLs or paths for program carousel display';
