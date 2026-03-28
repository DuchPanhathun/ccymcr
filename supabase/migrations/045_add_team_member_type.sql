-- Add member_type column to team_members table
ALTER TABLE team_members 
ADD COLUMN member_type TEXT NOT NULL DEFAULT 'staff' 
CHECK (member_type IN ('board', 'staff', 'intern'));

-- Update existing members (optional - categorize existing members)
-- You can manually update these based on your actual team structure
UPDATE team_members SET member_type = 'board' WHERE role LIKE '%Director%';
UPDATE team_members SET member_type = 'staff' WHERE member_type = 'staff';
