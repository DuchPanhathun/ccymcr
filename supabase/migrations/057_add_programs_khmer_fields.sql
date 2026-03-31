-- Khmer translations for public program content (optional; falls back to English when empty)
ALTER TABLE programs
ADD COLUMN IF NOT EXISTS title_km TEXT,
ADD COLUMN IF NOT EXISTS description_km TEXT,
ADD COLUMN IF NOT EXISTS badge_km TEXT,
ADD COLUMN IF NOT EXISTS goal_km TEXT,
ADD COLUMN IF NOT EXISTS priority_activities_km TEXT,
ADD COLUMN IF NOT EXISTS beneficiaries_km TEXT,
ADD COLUMN IF NOT EXISTS footer_text_km TEXT;

COMMENT ON COLUMN programs.title_km IS 'Program title in Khmer';
COMMENT ON COLUMN programs.description_km IS 'Program description in Khmer';
COMMENT ON COLUMN programs.badge_km IS 'Badge label in Khmer';
COMMENT ON COLUMN programs.goal_km IS 'Program goal in Khmer';
COMMENT ON COLUMN programs.priority_activities_km IS 'Priority activities (newline-separated) in Khmer';
COMMENT ON COLUMN programs.beneficiaries_km IS 'Beneficiaries line in Khmer';
COMMENT ON COLUMN programs.footer_text_km IS 'Footer text in Khmer';
