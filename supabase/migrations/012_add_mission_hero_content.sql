-- Insert default hero content for mission page
INSERT INTO hero_content (
  page,
  title,
  subtitle,
  primary_cta_text,
  primary_cta_href,
  secondary_cta_text,
  secondary_cta_href
) VALUES (
  'mission',
  'Our Mission & Vision',
  'Building a world where every person has the opportunity to thrive, and every community has the resources to create lasting positive change.',
  NULL,
  NULL,
  NULL,
  NULL
)
ON CONFLICT (page) DO NOTHING;
