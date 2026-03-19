-- Add page field to hero_content table to support multiple pages
ALTER TABLE hero_content ADD COLUMN IF NOT EXISTS page TEXT DEFAULT 'home';

-- Add unique constraint on page to ensure only one hero per page
CREATE UNIQUE INDEX IF NOT EXISTS hero_content_page_unique ON hero_content(page);

-- Update existing record to be for home page
UPDATE hero_content SET page = 'home' WHERE page IS NULL OR page = 'home';

-- Insert default hero content for about page
INSERT INTO hero_content (
  page,
  title,
  subtitle,
  primary_cta_text,
  primary_cta_href,
  secondary_cta_text,
  secondary_cta_href
) VALUES (
  'about',
  'About NGO Impact',
  'We believe in the power of communities to create lasting change. Since 2005, we''ve partnered with local leaders, volunteers, and donors to address the world''s most pressing challenges.',
  NULL,
  NULL,
  NULL,
  NULL
)
ON CONFLICT (page) DO NOTHING;
