-- Add news hero content to hero_content table
INSERT INTO hero_content (
  page,
  title,
  subtitle,
  primary_cta_text,
  primary_cta_href,
  secondary_cta_text,
  secondary_cta_href
) VALUES (
  'news',
  'News, Stories & Impact',
  'Read about the lives we''re transforming, the communities we''re serving, and the lasting change we''re creating together.',
  NULL,
  NULL,
  NULL,
  NULL
)
ON CONFLICT (page) DO NOTHING;
