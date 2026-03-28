-- Rename region column to province in network_members table
ALTER TABLE network_members 
RENAME COLUMN region TO province;

-- Drop old index on region
DROP INDEX IF EXISTS idx_network_members_region;

-- Create new index on province
CREATE INDEX IF NOT EXISTS idx_network_members_province ON network_members(province);

-- Update comment
COMMENT ON COLUMN network_members.province IS 'Province or state where the network member operates';
