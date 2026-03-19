-- Create success_stories_heading table
CREATE TABLE IF NOT EXISTS success_stories_heading (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  eyebrow TEXT NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

-- Create success_stories table
CREATE TABLE IF NOT EXISTS success_stories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  category TEXT NOT NULL,
  category_color TEXT NOT NULL,
  title TEXT NOT NULL,
  person_info TEXT NOT NULL,
  quote TEXT NOT NULL,
  description TEXT NOT NULL,
  display_order INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

-- Enable RLS
ALTER TABLE success_stories_heading ENABLE ROW LEVEL SECURITY;
ALTER TABLE success_stories ENABLE ROW LEVEL SECURITY;

-- Policies for success_stories_heading
CREATE POLICY "Anyone can view success stories heading"
  ON success_stories_heading
  FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can update success stories heading"
  ON success_stories_heading
  FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can insert success stories heading"
  ON success_stories_heading
  FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- Policies for success_stories
CREATE POLICY "Anyone can view success stories"
  ON success_stories
  FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can update success stories"
  ON success_stories
  FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can insert success stories"
  ON success_stories
  FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can delete success stories"
  ON success_stories
  FOR DELETE
  USING (auth.role() = 'authenticated');

-- Insert default heading
INSERT INTO success_stories_heading (eyebrow, title, subtitle) VALUES (
  'Success Stories',
  'Real Change, Real People',
  'Meet some of the individuals and communities whose lives have been transformed.'
);

-- Insert default stories
INSERT INTO success_stories (category, category_color, title, person_info, quote, description, display_order) VALUES
(
  'Education',
  'primary',
  'From Student to Teacher',
  'Amina, 24, Kenya',
  'I was one of the first students when the school opened in 2010. Now I''m teaching the next generation in my own village. Education changed everything for me and my family.',
  'Amina received a scholarship through our Education for All program, completed university, and returned to her community as a certified teacher. She now leads literacy programs for adult women in her region.',
  1
),
(
  'Healthcare',
  'secondary-blue',
  'A Mother''s Relief',
  'Maria, 32, Guatemala',
  'The mobile clinic saved my daughter''s life. Before, the nearest hospital was two days away. Now we have regular checkups and vaccines for all our children.',
  'Our mobile healthcare unit visits Maria''s village monthly, providing prenatal care, vaccinations, and treatment for common illnesses. Child mortality in the region has dropped by 40% since the program launched.',
  2
),
(
  'Economic Empowerment',
  'secondary-orange',
  'Building a Business, Building Independence',
  'Fatima, 38, Bangladesh',
  'The microfinance loan helped me start my tailoring business. Now I employ five other women and my children are in school. I never imagined this would be possible.',
  'Through our Women''s Empowerment program, Fatima received training, a small business loan, and ongoing mentorship. Her business has tripled its revenue in two years, and she''s become a role model in her community.',
  3
);
