-- Add hero_images array column to hero_content table
ALTER TABLE hero_content 
ADD COLUMN IF NOT EXISTS hero_images TEXT[] DEFAULT '{}';
