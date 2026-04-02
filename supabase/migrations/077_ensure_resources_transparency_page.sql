-- Idempotent: creates `resources_transparency_page` if it does not exist yet.
-- All hero titles, section headings, metrics text, and paper-copy copy live in `content` (JSONB).
-- Safe to run if 076_resources_transparency.sql already ran (CREATE IF NOT EXISTS + policy replace).

CREATE TABLE IF NOT EXISTS resources_transparency_page (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  content JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

ALTER TABLE resources_transparency_page ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can view resources_transparency_page" ON resources_transparency_page;
CREATE POLICY "Anyone can view resources_transparency_page"
  ON resources_transparency_page FOR SELECT USING (true);

DROP POLICY IF EXISTS "Authenticated users can insert resources_transparency_page" ON resources_transparency_page;
CREATE POLICY "Authenticated users can insert resources_transparency_page"
  ON resources_transparency_page FOR INSERT WITH CHECK (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Authenticated users can update resources_transparency_page" ON resources_transparency_page;
CREATE POLICY "Authenticated users can update resources_transparency_page"
  ON resources_transparency_page FOR UPDATE USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Authenticated users can delete resources_transparency_page" ON resources_transparency_page;
CREATE POLICY "Authenticated users can delete resources_transparency_page"
  ON resources_transparency_page FOR DELETE USING (auth.role() = 'authenticated');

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
