-- Create host_event_section table
CREATE TABLE IF NOT EXISTS host_event_section (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  eyebrow TEXT NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  description TEXT NOT NULL,
  list_items TEXT[] NOT NULL,
  cta_text TEXT NOT NULL,
  cta_href TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

-- Enable RLS
ALTER TABLE host_event_section ENABLE ROW LEVEL SECURITY;

-- Policy: Everyone can read
CREATE POLICY "Anyone can view host event section"
  ON host_event_section
  FOR SELECT
  USING (true);

-- Policy: Only authenticated users can update
CREATE POLICY "Authenticated users can update host event section"
  ON host_event_section
  FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- Insert default content
INSERT INTO host_event_section (eyebrow, title, subtitle, description, list_items, cta_text, cta_href) VALUES (
  'Get Involved',
  'Host an Event',
  'Organize a fundraiser, awareness campaign, or community gathering in your area.',
  'Want to make a difference in your community? We provide everything you need to host a successful event: promotional materials, event planning guides, and ongoing support from our team.',
  ARRAY[
    'Fundraising dinners and galas',
    'Community awareness campaigns',
    'School or workplace presentations',
    'Sports tournaments and charity runs',
    'Art exhibitions and cultural events'
  ],
  'Contact Us to Get Started',
  '/contact'
);
