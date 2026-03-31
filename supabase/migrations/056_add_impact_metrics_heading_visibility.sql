-- Allow admins to hide the entire impact metrics block from public visitors
ALTER TABLE impact_metrics_heading
  ADD COLUMN IF NOT EXISTS is_visible BOOLEAN NOT NULL DEFAULT true;
