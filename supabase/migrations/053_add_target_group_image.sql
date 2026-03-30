-- Add target_group_image field to where_we_do_content table
ALTER TABLE where_we_do_content
ADD COLUMN IF NOT EXISTS target_group_image TEXT DEFAULT 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&q=80';

-- Update existing record with default image if it exists
UPDATE where_we_do_content
SET target_group_image = 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&q=80'
WHERE target_group_image IS NULL;
