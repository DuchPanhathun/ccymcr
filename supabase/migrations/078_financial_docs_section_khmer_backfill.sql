-- Backfill Khmer headings for financial_docs_section when missing (older content JSON).
UPDATE resources_transparency_page
SET content = jsonb_set(
  jsonb_set(
    jsonb_set(
      content,
      '{financial_docs_section,eyebrow_km}',
      to_jsonb('ឯកសារហិរញ្ញវត្ថុ'::text)
    ),
    '{financial_docs_section,title_km}',
    to_jsonb('តម្លាភាពហិរញ្ញវត្ថុ'::text)
  ),
  '{financial_docs_section,subtitle_km}',
  to_jsonb(
    'របាយការណ៍ហិរញ្ញវត្ថុដែលបានសរសើរ ទម្រង់ពន្ធប្រចាំឆ្នាំ និងរបាយការណ៍សរសើរពីភាគីទីបី។'::text
  )
)
WHERE content ? 'financial_docs_section'
  AND (
    content->'financial_docs_section'->>'eyebrow_km' IS NULL
    OR btrim(coalesce(content->'financial_docs_section'->>'eyebrow_km', '')) = ''
  );
