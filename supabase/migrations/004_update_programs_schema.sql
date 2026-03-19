-- Add additional fields to programs table for the programs page
ALTER TABLE programs 
ADD COLUMN IF NOT EXISTS category TEXT,
ADD COLUMN IF NOT EXISTS countries INTEGER,
ADD COLUMN IF NOT EXISTS beneficiaries TEXT;

-- Update existing programs with default values
UPDATE programs SET 
  category = CASE 
    WHEN title LIKE '%Education%' THEN 'education'
    WHEN title LIKE '%Healthcare%' OR title LIKE '%Health%' THEN 'health'
    WHEN title LIKE '%Water%' THEN 'water'
    WHEN title LIKE '%Women%' OR title LIKE '%Empowerment%' THEN 'economic'
    WHEN title LIKE '%Relief%' OR title LIKE '%Emergency%' THEN 'relief'
    WHEN title LIKE '%Environment%' THEN 'environment'
    ELSE 'other'
  END,
  countries = CASE 
    WHEN footer_text ~ '[0-9]+' THEN CAST(regexp_replace(footer_text, '[^0-9]', '', 'g') AS INTEGER)
    ELSE 0
  END,
  beneficiaries = '1,000+ people'
WHERE category IS NULL;
