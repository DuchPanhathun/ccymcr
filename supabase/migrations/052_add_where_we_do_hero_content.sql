-- Insert default hero content for where-we-do page
INSERT INTO hero_content (
  page,
  title,
  subtitle,
  title_km,
  subtitle_km,
  primary_cta_text,
  primary_cta_href,
  secondary_cta_text,
  secondary_cta_href
) VALUES (
  'where-we-do',
  'Where We Do',
  'Discover our reach across Cambodia and our vision to expand child rights advocacy to every corner of the nation.',
  'ទីកន្លែងយើងធ្វើ',
  'ស្វែងយល់ពីវិសាលភាពរបស់យើងនៅទូទាំងប្រទេសកម្ពុជា និងនូវចក្ខុវិស័យរបស់យើងក្នុងការពង្រីកការតស៊ូមតិសិទ្ធិកុមារទៅគ្រប់ជ្រុងនៃប្រទេសជាតិ។',
  NULL,
  NULL,
  NULL,
  NULL
)
ON CONFLICT (page) DO NOTHING;
