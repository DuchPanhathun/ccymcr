-- Optional Khmer labels for network member list cards and detail quick info
ALTER TABLE network_members
  ADD COLUMN IF NOT EXISTS province_km TEXT,
  ADD COLUMN IF NOT EXISTS category_km TEXT,
  ADD COLUMN IF NOT EXISTS country_km TEXT,
  ADD COLUMN IF NOT EXISTS focus_km TEXT;

COMMENT ON COLUMN network_members.province_km IS 'Optional Khmer province; shown when site language is Khmer if set';
COMMENT ON COLUMN network_members.category_km IS 'Optional Khmer category; shown when site language is Khmer if set';
COMMENT ON COLUMN network_members.country_km IS 'Optional Khmer country; shown when site language is Khmer if set';
COMMENT ON COLUMN network_members.focus_km IS 'Optional Khmer focus areas; shown when site language is Khmer if set';
