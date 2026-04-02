-- Backfill Khmer headings for annual_section when missing (older content JSON).
UPDATE resources_transparency_page
SET content = jsonb_set(
  jsonb_set(
    jsonb_set(
      content,
      '{annual_section,eyebrow_km}',
      to_jsonb('របាយការណ៍ប្រចាំឆ្នាំ'::text)
    ),
    '{annual_section,title_km}',
    to_jsonb('ផលប៉ះពាល់របស់យើង ឆ្នាំជាប់ឆ្នាំ'::text)
  ),
  '{annual_section,subtitle_km}',
  to_jsonb(
    'របាយការណ៍លម្អិតអំពីកម្មវិធី ហិរញ្ញវត្ថុ និងលទ្ធផលរបស់យើង។'::text
  )
)
WHERE content ? 'annual_section'
  AND (
    content->'annual_section'->>'eyebrow_km' IS NULL
    OR btrim(coalesce(content->'annual_section'->>'eyebrow_km', '')) = ''
  );
