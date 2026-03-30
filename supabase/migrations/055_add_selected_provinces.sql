-- Migration: Add selected province IDs to where_we_do_content
-- Description: Store which provinces should be displayed on the map

ALTER TABLE where_we_do_content 
ADD COLUMN IF NOT EXISTS selected_province_ids INTEGER[] DEFAULT '{}';

-- Add comment
COMMENT ON COLUMN where_we_do_content.selected_province_ids IS 'Array of province IDs that should be displayed on the map as pins';
