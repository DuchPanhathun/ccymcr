ALTER TABLE gallery_categories
  ADD COLUMN IF NOT EXISTS label_km TEXT;

ALTER TABLE gallery_items
  ADD COLUMN IF NOT EXISTS caption_km TEXT;

COMMENT ON COLUMN gallery_categories.label_km IS 'Optional Khmer filter label; shown when site language is Khmer if set';
COMMENT ON COLUMN gallery_items.caption_km IS 'Optional Khmer caption; shown when site language is Khmer if set';
