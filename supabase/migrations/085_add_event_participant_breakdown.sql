-- Participant demographic breakdown for past events
ALTER TABLE events ADD COLUMN IF NOT EXISTS participants_girls     INTEGER;
ALTER TABLE events ADD COLUMN IF NOT EXISTS participants_boys      INTEGER;
ALTER TABLE events ADD COLUMN IF NOT EXISTS participants_nonbinary INTEGER;
ALTER TABLE events ADD COLUMN IF NOT EXISTS participants_indigenous INTEGER;
