-- Insert default hero content for programs page
INSERT INTO hero_content (
  page,
  title,
  subtitle,
  primary_cta_text,
  primary_cta_href,
  secondary_cta_text,
  secondary_cta_href
) VALUES (
  'programs',
  'Our Programs & Projects',
  'Sustainable, community-driven initiatives addressing the root causes of poverty and inequality across the globe.',
  'Support Our Work',
  '/donate',
  NULL,
  NULL
)
ON CONFLICT (page) DO NOTHING;
