-- Optional Khmer translations for team member cards (name, role, bio)
ALTER TABLE team_members
  ADD COLUMN IF NOT EXISTS name_km TEXT,
  ADD COLUMN IF NOT EXISTS role_km TEXT,
  ADD COLUMN IF NOT EXISTS bio_km TEXT;

COMMENT ON COLUMN team_members.name_km IS 'Optional Khmer name; shown when site language is Khmer if set';
COMMENT ON COLUMN team_members.role_km IS 'Optional Khmer role/title; shown when site language is Khmer if set';
COMMENT ON COLUMN team_members.bio_km IS 'Optional Khmer bio; shown when site language is Khmer if set';
