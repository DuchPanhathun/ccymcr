-- Add Khmer language fields to hero_content table
ALTER TABLE hero_content
ADD COLUMN IF NOT EXISTS title_km TEXT,
ADD COLUMN IF NOT EXISTS subtitle_km TEXT,
ADD COLUMN IF NOT EXISTS primary_cta_text_km TEXT,
ADD COLUMN IF NOT EXISTS secondary_cta_text_km TEXT;

-- Add comment to explain the new columns
COMMENT ON COLUMN hero_content.title_km IS 'Title in Khmer language';
COMMENT ON COLUMN hero_content.subtitle_km IS 'Subtitle in Khmer language';
COMMENT ON COLUMN hero_content.primary_cta_text_km IS 'Primary CTA button text in Khmer language';
COMMENT ON COLUMN hero_content.secondary_cta_text_km IS 'Secondary CTA button text in Khmer language';
