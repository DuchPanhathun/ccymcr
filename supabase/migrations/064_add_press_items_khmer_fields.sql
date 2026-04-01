-- Optional Khmer copy for press item cards and editor
ALTER TABLE press_items
  ADD COLUMN IF NOT EXISTS outlet_km TEXT,
  ADD COLUMN IF NOT EXISTS title_km TEXT,
  ADD COLUMN IF NOT EXISTS date_km TEXT;

COMMENT ON COLUMN press_items.outlet_km IS 'Optional Khmer media outlet name; shown when site language is Khmer if set';
COMMENT ON COLUMN press_items.title_km IS 'Optional Khmer headline; shown when site language is Khmer if set';
COMMENT ON COLUMN press_items.date_km IS 'Optional Khmer date line; shown when site language is Khmer if set';
