-- Optional Khmer translations for partners section heading and partner name fallback text
ALTER TABLE partners_heading
  ADD COLUMN IF NOT EXISTS title_km TEXT,
  ADD COLUMN IF NOT EXISTS subtitle_km TEXT;

ALTER TABLE partners
  ADD COLUMN IF NOT EXISTS name_km TEXT;

COMMENT ON COLUMN partners_heading.title_km IS 'Optional Khmer section title; shown when site language is Khmer if set';
COMMENT ON COLUMN partners_heading.subtitle_km IS 'Optional Khmer section subtitle; shown when site language is Khmer if set';
COMMENT ON COLUMN partners.name_km IS 'Optional Khmer name; shown when site language is Khmer and no logo, if set';
