-- Editable news filter tabs on /resources (News section)
CREATE TABLE IF NOT EXISTS resources_news_category_tabs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  items JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

ALTER TABLE resources_news_category_tabs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read resources_news_category_tabs"
  ON resources_news_category_tabs FOR SELECT USING (true);

CREATE POLICY "Allow authenticated insert resources_news_category_tabs"
  ON resources_news_category_tabs FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated update resources_news_category_tabs"
  ON resources_news_category_tabs FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated delete resources_news_category_tabs"
  ON resources_news_category_tabs FOR DELETE USING (auth.role() = 'authenticated');

INSERT INTO resources_news_category_tabs (items)
SELECT '[
  {"id":"all","label_en":"All Stories","label_km":"ទាំងអស់រឿងរ៉ាវ"},
  {"id":"news","label_en":"News","label_km":"ព័ត៌មាន"},
  {"id":"case-study","label_en":"Case Studies","label_km":"រឿងរ៉ាវសាកល្បង"},
  {"id":"success-story","label_en":"Success Stories","label_km":"រឿងរ៉ាវជោគជ័យ"},
  {"id":"press","label_en":"Press Releases","label_km":"ព័ត៌មានចូលរួម"}
]'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM resources_news_category_tabs);
