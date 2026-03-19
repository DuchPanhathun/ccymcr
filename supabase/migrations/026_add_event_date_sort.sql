-- Add date_sort field to events table for proper date comparison
ALTER TABLE events ADD COLUMN IF NOT EXISTS date_sort DATE;

-- Update existing records with parsed dates (these are approximations based on the date strings)
UPDATE events SET date_sort = '2026-04-15' WHERE title = 'Annual Gala Fundraiser';
UPDATE events SET date_sort = '2026-05-08' WHERE title = 'Clean Water 5K Run/Walk';
UPDATE events SET date_sort = '2026-04-22' WHERE title = 'Virtual Volunteer Orientation';
UPDATE events SET date_sort = '2026-05-20' WHERE title = 'Women''s Empowerment Workshop';
UPDATE events SET date_sort = '2026-06-01' WHERE title = 'Art for Impact Exhibition';
UPDATE events SET date_sort = '2026-06-15' WHERE title = 'Global Development Conference';
