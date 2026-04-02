-- List card / profile hero image URL for network members (storage public URL).
-- Original schema in create_network_members.sql already included image_url; this migration is idempotent for older DBs.
ALTER TABLE network_members
  ADD COLUMN IF NOT EXISTS image_url TEXT;

COMMENT ON COLUMN network_members.image_url IS 'Public URL for organization photo (list card and detail page); typically Supabase Storage images bucket network-members/';
