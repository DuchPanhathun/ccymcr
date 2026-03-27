-- Add image field to programs table
ALTER TABLE programs 
ADD COLUMN IF NOT EXISTS image TEXT;

-- Add a comment to describe the new column
COMMENT ON COLUMN programs.image IS 'URL or path to the program image';
