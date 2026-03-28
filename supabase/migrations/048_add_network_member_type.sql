-- Add member_type field to network_members table to distinguish between types
ALTER TABLE network_members 
ADD COLUMN IF NOT EXISTS member_type TEXT NOT NULL DEFAULT 'network-member';

-- Add constraint to ensure only valid member types
ALTER TABLE network_members 
ADD CONSTRAINT valid_member_type 
CHECK (member_type IN ('network-member', 'child-youth-club'));

-- Create index for better filtering performance
CREATE INDEX IF NOT EXISTS idx_network_members_type ON network_members(member_type);

-- Update existing members based on their category or name pattern
-- Update any members that have 'youth' or 'club' in their name to child-youth-club
UPDATE network_members 
SET member_type = 'child-youth-club' 
WHERE LOWER(name) LIKE '%youth%' OR LOWER(name) LIKE '%club%';

-- Add comment
COMMENT ON COLUMN network_members.member_type IS 'Type of network member: network-member or child-youth-club';
