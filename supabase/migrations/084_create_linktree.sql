-- Create linktree_config table for storing the public linktree page configuration
CREATE TABLE IF NOT EXISTS linktree_config (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL DEFAULT 'CCYMCR',
  subtitle TEXT NOT NULL DEFAULT 'Follow us on social media',
  links JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

-- Seed one default row
INSERT INTO linktree_config (title, subtitle, links)
VALUES (
  'CCYMCR',
  'Follow us on social media',
  '[
    {"id": "1", "platform": "facebook",  "label": "Facebook",  "url": "#", "enabled": true,  "order": 1},
    {"id": "2", "platform": "instagram", "label": "Instagram", "url": "#", "enabled": true,  "order": 2},
    {"id": "3", "platform": "telegram",  "label": "Telegram",  "url": "#", "enabled": true,  "order": 3},
    {"id": "4", "platform": "youtube",   "label": "YouTube",   "url": "#", "enabled": false, "order": 4},
    {"id": "5", "platform": "linkedin",  "label": "LinkedIn",  "url": "#", "enabled": false, "order": 5}
  ]'::jsonb
);

-- Enable RLS
ALTER TABLE linktree_config ENABLE ROW LEVEL SECURITY;

-- Public read access
CREATE POLICY "Public can read linktree" ON linktree_config
  FOR SELECT USING (true);

-- Only authenticated users can update
CREATE POLICY "Auth users can update linktree" ON linktree_config
  FOR UPDATE USING (auth.uid() IS NOT NULL);
