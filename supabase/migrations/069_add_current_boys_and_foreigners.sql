-- Current member breakdown: boys and ethnic minority
ALTER TABLE where_we_do_content
  ADD COLUMN IF NOT EXISTS current_boys INTEGER NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS current_ethnic_minority INTEGER NOT NULL DEFAULT 0;

COMMENT ON COLUMN where_we_do_content.current_boys IS 'Count of boy members (current snapshot)';
COMMENT ON COLUMN where_we_do_content.current_ethnic_minority IS 'Count of ethnic minority members (current snapshot)';
