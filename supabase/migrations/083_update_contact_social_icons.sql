-- Update social_links icons from emoji to FontAwesome brand icon names
-- Icon values correspond to @fortawesome/free-brands-svg-icons keys (e.g. "facebook" -> faFacebook)
UPDATE contact_page_content
SET social_links = '[
  {"name": "Facebook", "url": "#", "icon": "facebook"},
  {"name": "Twitter", "url": "#", "icon": "x-twitter"},
  {"name": "Instagram", "url": "#", "icon": "instagram"},
  {"name": "LinkedIn", "url": "#", "icon": "linkedin"},
  {"name": "YouTube", "url": "#", "icon": "youtube"}
]'::jsonb;
