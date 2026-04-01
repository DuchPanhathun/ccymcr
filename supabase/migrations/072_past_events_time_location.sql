-- Backfill time and location for seed past events (were empty in 027_add_past_events.sql)
UPDATE events SET
  time = '9:00 AM - 5:00 PM',
  location = 'Convention Center, Washington DC'
WHERE title = 'Global Health Symposium' AND date_sort = '2025-10-10';

UPDATE events SET
  time = '10:00 AM - 4:00 PM',
  location = 'Community Center, New York'
WHERE title = 'Holiday Gift Drive 2025' AND date_sort = '2025-12-15';

UPDATE events SET
  time = '2:00 PM - 6:00 PM',
  location = 'Riverside Community Garden, New York'
WHERE title = 'Community Garden Launch' AND date_sort = '2025-08-20';
