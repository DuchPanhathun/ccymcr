-- Create contact_page_content table for editable contact page
CREATE TABLE IF NOT EXISTS contact_page_content (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,

  -- Office entries stored as JSONB array
  -- Each entry: { name, name_km, address, phone, email }
  offices JSONB DEFAULT '[]'::jsonb,

  -- Office hours stored as JSONB array
  -- Each entry: { day, day_km, hours, hours_km }
  office_hours JSONB DEFAULT '[]'::jsonb,

  -- Emergency contact line
  emergency_text TEXT,
  emergency_text_km TEXT,

  -- Department contacts stored as JSONB array
  -- Each entry: { dept, dept_km, email }
  departments JSONB DEFAULT '[]'::jsonb,

  -- Social media section
  social_heading TEXT DEFAULT 'Follow Us on Social Media',
  social_heading_km TEXT,
  social_description TEXT DEFAULT 'Stay updated with our latest news, impact stories, and opportunities to get involved.',
  social_description_km TEXT,

  -- Social links stored as JSONB array
  -- Each entry: { name, url, icon (FontAwesome brand icon name, e.g. "facebook") }
  social_links JSONB DEFAULT '[]'::jsonb,

  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

-- Enable RLS
ALTER TABLE contact_page_content ENABLE ROW LEVEL SECURITY;

-- Policy: Everyone can read contact page content
CREATE POLICY "Anyone can view contact page content"
  ON contact_page_content
  FOR SELECT
  USING (true);

-- Policy: Only authenticated users can update
CREATE POLICY "Authenticated users can update contact page content"
  ON contact_page_content
  FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- Policy: Only authenticated users can insert
CREATE POLICY "Authenticated users can insert contact page content"
  ON contact_page_content
  FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- Insert default contact page content
INSERT INTO contact_page_content (
  offices,
  office_hours,
  emergency_text,
  emergency_text_km,
  departments,
  social_heading,
  social_heading_km,
  social_description,
  social_description_km,
  social_links
) VALUES (
  '[
    {
      "name": "Headquarters",
      "name_km": "ការិយាល័យកណ្តាល",
      "address": "123 Impact Avenue\nNew York, NY 10001\nUnited States",
      "phone": "+1 (212) 555-1234",
      "email": "info@ngoimpact.org"
    },
    {
      "name": "Regional Office - Africa",
      "name_km": "ការិយាល័យតំបន់ - អាហ្វ្រិក",
      "address": "45 Uhuru Street\nNairobi, Kenya",
      "phone": "",
      "email": "africa@ngoimpact.org"
    },
    {
      "name": "Regional Office - Asia Pacific",
      "name_km": "ការិយាល័យតំបន់ - អាស៊ីប៉ាស៊ីហ្វិក",
      "address": "88 Marina Bay\nSingapore 018956",
      "phone": "",
      "email": "asia@ngoimpact.org"
    }
  ]'::jsonb,
  '[
    {"day": "Monday - Friday", "day_km": "ច័ន្ទ - សុក្រ", "hours": "9:00 AM - 6:00 PM EST", "hours_km": "9:00 AM - 6:00 PM EST"},
    {"day": "Saturday", "day_km": "សៅរ៍", "hours": "10:00 AM - 2:00 PM EST", "hours_km": "10:00 AM - 2:00 PM EST"},
    {"day": "Sunday", "day_km": "អាទិត្យ", "hours": "Closed", "hours_km": "បិទ"}
  ]'::jsonb,
  'For urgent matters outside office hours, please call our 24/7 emergency line: +1 (212) 555-9999',
  'សម្រាប់បញ្ហាបន្ទាន់ក្រៅម៉ោងធ្វើការ សូមទូរស័ព្ទទៅខ្សែទូរស័ព្ទបន្ទាន់ ២៤/៧: +1 (212) 555-9999',
  '[
    {"dept": "Donations", "dept_km": "បរិច្ចាគ", "email": "donate@ngoimpact.org"},
    {"dept": "Volunteer", "dept_km": "ស្ម័គ្រចិត្ត", "email": "volunteer@ngoimpact.org"},
    {"dept": "Partnerships", "dept_km": "ភាពជាដៃគូ", "email": "partners@ngoimpact.org"},
    {"dept": "Media & Press", "dept_km": "ប្រព័ន្ធផ្សព្វផ្សាយ", "email": "press@ngoimpact.org"}
  ]'::jsonb,
  'Follow Us on Social Media',
  'តាមដានយើងនៅលើបណ្តាញសង្គម',
  'Stay updated with our latest news, impact stories, and opportunities to get involved.',
  'ទទួលបានព័ត៌មានថ្មីៗអំពីព័ត៌មាន រឿងផលប៉ះពាល់ និងឱកាសចូលរួមរបស់យើង។',
  '[
    {"name": "Facebook", "url": "#", "icon": "📘"},
    {"name": "Twitter", "url": "#", "icon": "🐦"},
    {"name": "Instagram", "url": "#", "icon": "📸"},
    {"name": "LinkedIn", "url": "#", "icon": "💼"},
    {"name": "YouTube", "url": "#", "icon": "📹"}
  ]'::jsonb
);
