-- Add events hero content to hero_content table
INSERT INTO hero_content (
  page,
  title,
  subtitle,
  primary_cta_text,
  primary_cta_href,
  secondary_cta_text,
  secondary_cta_href
) VALUES (
  'events',
  'Events & Gatherings',
  'Join us at fundraisers, workshops, conferences, and community events. Connect with fellow supporters and see our impact firsthand.',
  NULL,
  NULL,
  NULL,
  NULL
)
ON CONFLICT (page) DO NOTHING;
