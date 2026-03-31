-- Khmer translations for home summary section
ALTER TABLE home_summary_content
  ADD COLUMN IF NOT EXISTS history_summary_km TEXT,
  ADD COLUMN IF NOT EXISTS mission_summary_km TEXT,
  ADD COLUMN IF NOT EXISTS vision_summary_km TEXT,
  ADD COLUMN IF NOT EXISTS core_values_summary_km TEXT;

COMMENT ON COLUMN home_summary_content.history_summary_km IS 'History summary in Khmer';
COMMENT ON COLUMN home_summary_content.mission_summary_km IS 'Mission summary in Khmer';
COMMENT ON COLUMN home_summary_content.vision_summary_km IS 'Vision summary in Khmer';
COMMENT ON COLUMN home_summary_content.core_values_summary_km IS 'Core values summary in Khmer';
