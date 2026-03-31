-- Khmer translations for about page content
ALTER TABLE about_content
  ADD COLUMN IF NOT EXISTS story_eyebrow_km TEXT,
  ADD COLUMN IF NOT EXISTS story_title_km TEXT,
  ADD COLUMN IF NOT EXISTS story_paragraph_1_km TEXT,
  ADD COLUMN IF NOT EXISTS story_paragraph_2_km TEXT,
  ADD COLUMN IF NOT EXISTS story_paragraph_3_km TEXT,
  ADD COLUMN IF NOT EXISTS approach_title_km TEXT,
  ADD COLUMN IF NOT EXISTS approach_description_km TEXT,
  ADD COLUMN IF NOT EXISTS values_title_km TEXT,
  ADD COLUMN IF NOT EXISTS values_description_km TEXT,
  ADD COLUMN IF NOT EXISTS impact_title_km TEXT,
  ADD COLUMN IF NOT EXISTS impact_description_km TEXT,
  ADD COLUMN IF NOT EXISTS about_us_heading_km TEXT;

COMMENT ON COLUMN about_content.about_us_heading_km IS 'Optional Khmer title for the About Us section heading';
