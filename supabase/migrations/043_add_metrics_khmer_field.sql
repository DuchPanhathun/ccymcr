-- Add Khmer language field to metrics table
ALTER TABLE metrics
ADD COLUMN IF NOT EXISTS label_km TEXT;

-- Add comment to explain the new column
COMMENT ON COLUMN metrics.label_km IS 'Label in Khmer language';
