-- Add gallery hero content to hero_content table
INSERT INTO hero_content (
  page,
  title,
  subtitle,
  primary_cta_text,
  primary_cta_href,
  secondary_cta_text,
  secondary_cta_href
) VALUES (
  'gallery',
  'Photo & Video Gallery',
  'Visual stories from the field. See the faces and places behind our impact.',
  NULL,
  NULL,
  NULL,
  NULL
)
ON CONFLICT (page) DO NOTHING;
