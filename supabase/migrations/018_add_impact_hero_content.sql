-- Insert default hero content for impact page
INSERT INTO hero_content (
  page,
  title,
  subtitle,
  primary_cta_text,
  primary_cta_href,
  secondary_cta_text,
  secondary_cta_href
) VALUES (
  'impact',
  'Our Impact',
  'Measurable change in the lives of thousands. Real stories from the communities we serve.',
  'Support Our Work',
  '/donate',
  NULL,
  NULL
)
ON CONFLICT (page) DO NOTHING;
