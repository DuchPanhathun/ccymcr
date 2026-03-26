-- Add mission_image and vision_image columns to mission_content table
ALTER TABLE mission_content
ADD COLUMN IF NOT EXISTS mission_image TEXT,
ADD COLUMN IF NOT EXISTS vision_image TEXT;
