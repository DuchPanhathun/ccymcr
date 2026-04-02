-- Annual reports & financial transparency content for /resources (Annual Reports tab)
-- Data is read via /api/resources-transparency; edit rows in Supabase or use authenticated API routes.

CREATE TABLE IF NOT EXISTS annual_reports (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  year INTEGER NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  highlights JSONB NOT NULL DEFAULT '[]'::jsonb,
  pdf_url TEXT,
  pdf_size TEXT,
  online_url TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  title_km TEXT,
  description_km TEXT,
  highlights_km JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

CREATE TABLE IF NOT EXISTS financial_documents (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  date_label TEXT NOT NULL,
  doc_type TEXT NOT NULL,
  file_url TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  title_km TEXT,
  description_km TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

CREATE TABLE IF NOT EXISTS resources_transparency_page (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  content JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

ALTER TABLE annual_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE financial_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE resources_transparency_page ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view annual_reports"
  ON annual_reports FOR SELECT USING (true);

CREATE POLICY "Authenticated users can insert annual_reports"
  ON annual_reports FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update annual_reports"
  ON annual_reports FOR UPDATE USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can delete annual_reports"
  ON annual_reports FOR DELETE USING (auth.role() = 'authenticated');

CREATE POLICY "Anyone can view financial_documents"
  ON financial_documents FOR SELECT USING (true);

CREATE POLICY "Authenticated users can insert financial_documents"
  ON financial_documents FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update financial_documents"
  ON financial_documents FOR UPDATE USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can delete financial_documents"
  ON financial_documents FOR DELETE USING (auth.role() = 'authenticated');

CREATE POLICY "Anyone can view resources_transparency_page"
  ON resources_transparency_page FOR SELECT USING (true);

CREATE POLICY "Authenticated users can insert resources_transparency_page"
  ON resources_transparency_page FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update resources_transparency_page"
  ON resources_transparency_page FOR UPDATE USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can delete resources_transparency_page"
  ON resources_transparency_page FOR DELETE USING (auth.role() = 'authenticated');

-- Seed annual reports (placeholder URLs — set pdf_url / online_url when files are hosted)
INSERT INTO annual_reports (year, title, description, highlights, pdf_size, display_order)
SELECT * FROM (VALUES
  (2025, '2025 Annual Report',
   'Record-breaking year with 50,000+ lives impacted across 35 countries. Major expansion in education and healthcare programs.',
   '["50,000+ direct beneficiaries", "120+ active programs", "95% program efficiency", "$25M raised"]'::jsonb,
   '4.2 MB', 0),
  (2024, '2024 Annual Report',
   'Significant growth in women''s empowerment and clean water initiatives. Launched programs in 5 new countries.',
   '["42,000+ direct beneficiaries", "105+ active programs", "94% program efficiency", "$21M raised"]'::jsonb,
   '3.8 MB', 1),
  (2023, '2023 Annual Report',
   'Focus on post-pandemic recovery and education access. Major partnership announcements with tech companies.',
   '["38,000+ direct beneficiaries", "95+ active programs", "93% program efficiency", "$18M raised"]'::jsonb,
   '3.5 MB', 2),
  (2022, '2022 Annual Report',
   'Continued adaptation to global challenges. Emergency response to multiple humanitarian crises.',
   '["35,000+ direct beneficiaries", "88+ active programs", "92% program efficiency", "$16M raised"]'::jsonb,
   '3.2 MB', 3),
  (2021, '2021 Annual Report',
   'Resilience and innovation during pandemic challenges. Virtual program expansion and remote volunteer engagement.',
   '["32,000+ direct beneficiaries", "82+ active programs", "91% program efficiency", "$14M raised"]'::jsonb,
   '3.0 MB', 4)
) AS v(year, title, description, highlights, pdf_size, display_order)
WHERE NOT EXISTS (SELECT 1 FROM annual_reports LIMIT 1);

INSERT INTO financial_documents (title, description, date_label, doc_type, display_order)
SELECT * FROM (VALUES
  ('2025 Financial Statements (Audited)',
   'Complete financial overview including balance sheet, income statement, and cash flow analysis.',
   'March 2026', 'Financial', 0),
  ('2025 Form 990 (Tax Return)',
   'IRS Form 990 providing detailed financial and operational information.',
   'February 2026', 'Tax', 1),
  ('Third-Party Audit Report 2025',
   'Independent audit by certified public accounting firm verifying financial practices.',
   'February 2026', 'Audit', 2),
  ('Program Impact Report 2025',
   'Comprehensive analysis of program outcomes, beneficiary data, and impact metrics.',
   'January 2026', 'Impact', 3)
) AS v(title, description, date_label, doc_type, display_order)
WHERE NOT EXISTS (SELECT 1 FROM financial_documents LIMIT 1);

INSERT INTO resources_transparency_page (content)
SELECT $tp$
{
  "hero_title": "Annual Reports & Transparency",
  "hero_subtitle": "Complete transparency in our operations, finances, and impact. Download detailed reports and audited financial statements.",
  "hero_title_km": null,
  "hero_subtitle_km": null,
  "annual_section": {
    "eyebrow": "Annual Reports",
    "title": "Our Impact, Year by Year",
    "subtitle": "Comprehensive reports detailing our programs, finances, and outcomes.",
    "eyebrow_km": "របាយការណ៍ប្រចាំឆ្នាំ",
    "title_km": "ផលប៉ះពាល់របស់យើង ឆ្នាំជាប់ឆ្នាំ",
    "subtitle_km": "របាយការណ៍លម្អិតអំពីកម្មវិធី ហិរញ្ញវត្ថុ និងលទ្ធផលរបស់យើង។"
  },
  "financial_docs_section": {
    "eyebrow": "Financial Documents",
    "title": "Financial Transparency",
    "subtitle": "Audited financial statements, tax returns, and third-party audit reports.",
    "eyebrow_km": "ឯកសារហិរញ្ញវត្ថុ",
    "title_km": "តម្លាភាពហិរញ្ញវត្ថុ",
    "subtitle_km": "របាយការណ៍ហិរញ្ញវត្ថុដែលបានសរសើរ ទម្រង់ពន្ធប្រចាំឆ្នាំ និងរបាយការណ៍សរសើរពីភាគីទីបី។"
  },
  "overview_section": {
    "eyebrow": "By the Numbers",
    "title": "Financial Overview 2025",
    "eyebrow_km": null,
    "title_km": null
  },
  "financial_metrics": [
    { "value": "$25M", "label": "Total Revenue", "sublabel": "15% increase from 2024", "accent": "primary" },
    { "value": "$23.75M", "label": "Program Expenses", "sublabel": "95% of total expenses", "accent": "secondary-blue" },
    { "value": "$1.25M", "label": "Admin Costs", "sublabel": "5% of total expenses", "accent": "secondary-green" },
    { "value": "$8M", "label": "Net Assets", "sublabel": "Strong financial position", "accent": "secondary-orange" }
  ],
  "revenue_heading": "Revenue Sources 2025",
  "revenue_sources": [
    { "source": "Individual Donations", "percentage": "42%", "amount": "$10.5M" },
    { "source": "Corporate Partnerships", "percentage": "28%", "amount": "$7M" },
    { "source": "Foundation Grants", "percentage": "20%", "amount": "$5M" },
    { "source": "Institutional Funding", "percentage": "10%", "amount": "$2.5M" }
  ],
  "program_heading": "Program Allocation 2025",
  "program_allocation": [
    { "program": "Education", "percentage": "28%" },
    { "program": "Healthcare", "percentage": "25%" },
    { "program": "Water & Sanitation", "percentage": "18%" },
    { "program": "Economic Development", "percentage": "15%" },
    { "program": "Emergency Relief", "percentage": "10%" },
    { "program": "Environment", "percentage": "4%" }
  ],
  "certifications_section": {
    "eyebrow": "Certifications",
    "title": "Third-Party Ratings & Recognition",
    "eyebrow_km": null,
    "title_km": null
  },
  "certifications": [
    { "organization": "Charity Navigator", "rating": "4-Star Rating", "description": "Highest rating for financial health and accountability" },
    { "organization": "GuideStar", "rating": "Platinum Seal", "description": "Recognized for transparency and impact reporting" },
    { "organization": "BBB Wise Giving Alliance", "rating": "Accredited", "description": "Meets all 20 standards for charity accountability" },
    { "organization": "Global NGO Transparency", "rating": "Top 10 Ranking", "description": "Ranked among most transparent organizations globally" }
  ],
  "paper_copy": {
    "title": "Request Paper Copies",
    "body": "Need a printed copy of our annual report or financial statements? We're happy to mail them to you free of charge.",
    "cta_label": "Request Paper Copy",
    "cta_href": "/contact",
    "title_km": null,
    "body_km": null,
    "cta_label_km": null
  }
}
$tp$::jsonb
WHERE NOT EXISTS (SELECT 1 FROM resources_transparency_page LIMIT 1);
