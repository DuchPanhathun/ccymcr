ALTER TABLE host_event_section
  ADD COLUMN IF NOT EXISTS eyebrow_km TEXT,
  ADD COLUMN IF NOT EXISTS title_km TEXT,
  ADD COLUMN IF NOT EXISTS subtitle_km TEXT,
  ADD COLUMN IF NOT EXISTS description_km TEXT,
  ADD COLUMN IF NOT EXISTS list_items_km TEXT[],
  ADD COLUMN IF NOT EXISTS cta_text_km TEXT;

COMMENT ON COLUMN host_event_section.eyebrow_km IS 'Optional Khmer eyebrow; shown when site language is Khmer if set';
COMMENT ON COLUMN host_event_section.title_km IS 'Optional Khmer title; shown when site language is Khmer if set';
COMMENT ON COLUMN host_event_section.subtitle_km IS 'Optional Khmer subtitle; shown when site language is Khmer if set';
COMMENT ON COLUMN host_event_section.description_km IS 'Optional Khmer description; shown when site language is Khmer if set';
COMMENT ON COLUMN host_event_section.list_items_km IS 'Optional Khmer list items (parallel to list_items); shown when site language is Khmer if set';
COMMENT ON COLUMN host_event_section.cta_text_km IS 'Optional Khmer CTA label; shown when site language is Khmer if set';
