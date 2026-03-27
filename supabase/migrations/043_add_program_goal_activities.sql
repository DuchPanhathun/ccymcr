-- Add goal and priority_activities fields to programs table
ALTER TABLE programs 
ADD COLUMN IF NOT EXISTS goal TEXT,
ADD COLUMN IF NOT EXISTS priority_activities TEXT;

-- Add a comment to describe the new columns
COMMENT ON COLUMN programs.goal IS 'The main objective or goal of the program';
COMMENT ON COLUMN programs.priority_activities IS 'Priority activity clusters for the program';
