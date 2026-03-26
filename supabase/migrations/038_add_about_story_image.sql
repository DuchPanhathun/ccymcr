-- Add story_image column to about_content table
ALTER TABLE about_content
ADD COLUMN IF NOT EXISTS story_image TEXT;
