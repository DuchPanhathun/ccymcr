-- Create site_metadata table for editable SEO and site-wide metadata
CREATE TABLE IF NOT EXISTS site_metadata (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,

  -- Basic site info
  site_title TEXT NOT NULL DEFAULT 'CCYMCR - Cambodia Children and Young People Movement for Child Rights',
  site_title_template TEXT NOT NULL DEFAULT '%s | CCYMCR',
  site_description TEXT NOT NULL DEFAULT 'Cambodia Children and Young People Movement for Child Rights (CCYMCR) is a leading NGO empowering children and youth in Cambodia through education, advocacy, and child protection programs. Join us in creating lasting change.',
  keywords JSONB DEFAULT '["CCYMCR", "Cambodia children rights", "child rights Cambodia", "youth empowerment Cambodia", "child protection Cambodia", "NGO Cambodia", "children NGO", "youth movement Cambodia", "child advocacy", "education Cambodia", "volunteer Cambodia", "donate to children", "child welfare Cambodia", "youth development", "human rights Cambodia"]'::jsonb,

  -- OpenGraph
  og_title TEXT DEFAULT 'CCYMCR - Empowering Children and Youth in Cambodia',
  og_description TEXT DEFAULT 'Cambodia Children and Young People Movement for Child Rights (CCYMCR) is a leading NGO empowering children and youth in Cambodia through education, advocacy, and child protection programs.',
  og_image TEXT DEFAULT '/og-image.jpg',

  -- Twitter
  twitter_title TEXT DEFAULT 'CCYMCR - Empowering Children and Youth in Cambodia',
  twitter_description TEXT DEFAULT 'Cambodia Children and Young People Movement for Child Rights (CCYMCR) is a leading NGO empowering children and youth in Cambodia through education, advocacy, and child protection programs.',
  twitter_creator TEXT DEFAULT '@CCYMCR',

  -- Organization schema
  org_name TEXT DEFAULT 'Cambodia Children and Young People Movement for Child Rights',
  org_alternate_name TEXT DEFAULT 'CCYMCR',
  org_description TEXT DEFAULT 'Cambodia Children and Young People Movement for Child Rights (CCYMCR) is a leading NGO empowering children and youth in Cambodia through education, advocacy, and child protection programs.',
  org_logo TEXT DEFAULT '/logo.png',
  org_founding_date TEXT DEFAULT '2010',
  org_email TEXT DEFAULT 'info@ccymcr.org',
  org_address_country TEXT DEFAULT 'Cambodia',
  org_address_region TEXT DEFAULT 'Phnom Penh',
  org_facebook_url TEXT DEFAULT 'https://www.facebook.com/CCYMCR/',

  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

-- Enable RLS
ALTER TABLE site_metadata ENABLE ROW LEVEL SECURITY;

-- Policy: Everyone can read site metadata
CREATE POLICY "Anyone can view site metadata"
  ON site_metadata
  FOR SELECT
  USING (true);

-- Policy: Only authenticated users can update
CREATE POLICY "Authenticated users can update site metadata"
  ON site_metadata
  FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- Policy: Only authenticated users can insert
CREATE POLICY "Authenticated users can insert site metadata"
  ON site_metadata
  FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- Insert default site metadata
INSERT INTO site_metadata (
  site_title,
  site_title_template,
  site_description,
  keywords,
  og_title,
  og_description,
  og_image,
  twitter_title,
  twitter_description,
  twitter_creator,
  org_name,
  org_alternate_name,
  org_description,
  org_logo,
  org_founding_date,
  org_email,
  org_address_country,
  org_address_region,
  org_facebook_url
) VALUES (
  'CCYMCR - Cambodia Children and Young People Movement for Child Rights',
  '%s | CCYMCR',
  'Cambodia Children and Young People Movement for Child Rights (CCYMCR) is a leading NGO empowering children and youth in Cambodia through education, advocacy, and child protection programs. Join us in creating lasting change.',
  '["CCYMCR", "Cambodia children rights", "child rights Cambodia", "youth empowerment Cambodia", "child protection Cambodia", "NGO Cambodia", "children NGO", "youth movement Cambodia", "child advocacy", "education Cambodia", "volunteer Cambodia", "donate to children", "child welfare Cambodia", "youth development", "human rights Cambodia"]'::jsonb,
  'CCYMCR - Empowering Children and Youth in Cambodia',
  'Cambodia Children and Young People Movement for Child Rights (CCYMCR) is a leading NGO empowering children and youth in Cambodia through education, advocacy, and child protection programs.',
  '/og-image.jpg',
  'CCYMCR - Empowering Children and Youth in Cambodia',
  'Cambodia Children and Young People Movement for Child Rights (CCYMCR) is a leading NGO empowering children and youth in Cambodia through education, advocacy, and child protection programs.',
  '@CCYMCR',
  'Cambodia Children and Young People Movement for Child Rights',
  'CCYMCR',
  'Cambodia Children and Young People Movement for Child Rights (CCYMCR) is a leading NGO empowering children and youth in Cambodia through education, advocacy, and child protection programs.',
  '/logo.png',
  '2010',
  'info@ccymcr.org',
  'Cambodia',
  'Phnom Penh',
  'https://www.facebook.com/CCYMCR/'
);
