-- Editable beneficiary group cards under "Who We Serve" / target group section
ALTER TABLE where_we_do_content
  ADD COLUMN IF NOT EXISTS beneficiary_group_1_title_en TEXT NOT NULL DEFAULT 'Children & Youth',
  ADD COLUMN IF NOT EXISTS beneficiary_group_1_title_km TEXT NOT NULL DEFAULT 'កុមារ និងយុវជន',
  ADD COLUMN IF NOT EXISTS beneficiary_group_1_description_en TEXT NOT NULL DEFAULT 'Ages 6-24 years',
  ADD COLUMN IF NOT EXISTS beneficiary_group_1_description_km TEXT NOT NULL DEFAULT 'អាយុ 6-24 ឆ្នាំ',
  ADD COLUMN IF NOT EXISTS beneficiary_group_2_title_en TEXT NOT NULL DEFAULT 'Club Leaders',
  ADD COLUMN IF NOT EXISTS beneficiary_group_2_title_km TEXT NOT NULL DEFAULT 'អ្នកដឹកនាំក្លឹប',
  ADD COLUMN IF NOT EXISTS beneficiary_group_2_description_en TEXT NOT NULL DEFAULT 'Youth leading communities',
  ADD COLUMN IF NOT EXISTS beneficiary_group_2_description_km TEXT NOT NULL DEFAULT 'យុវជនដែលដឹកនាំសហគមន៍';

COMMENT ON COLUMN where_we_do_content.beneficiary_group_1_title_en IS 'First beneficiary card title (English)';
COMMENT ON COLUMN where_we_do_content.beneficiary_group_2_title_en IS 'Second beneficiary card title (English)';
