-- Create events table
CREATE TABLE IF NOT EXISTS events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  date TEXT NOT NULL,
  time TEXT NOT NULL,
  location TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL,
  price TEXT NOT NULL,
  spots TEXT NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_by UUID REFERENCES auth.users(id)
);

-- Enable RLS
ALTER TABLE events ENABLE ROW LEVEL SECURITY;

-- Policy: Everyone can read events
CREATE POLICY "Anyone can view events"
  ON events
  FOR SELECT
  USING (true);

-- Policy: Only authenticated users can insert events
CREATE POLICY "Authenticated users can insert events"
  ON events
  FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- Policy: Only authenticated users can update events
CREATE POLICY "Authenticated users can update events"
  ON events
  FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- Policy: Only authenticated users can delete events
CREATE POLICY "Authenticated users can delete events"
  ON events
  FOR DELETE
  USING (auth.role() = 'authenticated');

-- Insert default upcoming events
INSERT INTO events (title, date, time, location, description, category, price, spots, display_order) VALUES
  ('Annual Gala Fundraiser', 'April 15, 2026', '6:00 PM - 10:00 PM', 'Grand Hotel Ballroom, New York City', 'Join us for an elegant evening of dining, entertainment, and inspiration as we celebrate our impact and raise funds for education programs.', 'Fundraiser', '$150 per person', '120 spots remaining', 1),
  ('Clean Water 5K Run/Walk', 'May 8, 2026', '8:00 AM - 12:00 PM', 'Central Park, New York', 'Participate in our charity run to raise awareness and funds for clean water initiatives. All fitness levels welcome!', 'Community', 'Free (donations encouraged)', '500 spots remaining', 2),
  ('Virtual Volunteer Orientation', 'April 22, 2026', '7:00 PM - 8:30 PM', 'Online (Zoom)', 'Learn about remote volunteer opportunities and how you can contribute from anywhere in the world. Q&A session included.', 'Volunteer', 'Free', 'Unlimited', 3),
  ('Women''s Empowerment Workshop', 'May 20, 2026', '2:00 PM - 5:00 PM', 'Community Center, San Francisco', 'Interactive workshop featuring successful women entrepreneurs from our programs sharing their stories and insights.', 'Workshop', 'Free', '50 spots remaining', 4),
  ('Art for Impact Exhibition', 'June 1-30, 2026', '10:00 AM - 6:00 PM daily', 'City Gallery, Chicago', 'Month-long art exhibition featuring works created by program beneficiaries. All proceeds support our arts education programs.', 'Exhibition', 'Free admission', 'Open to all', 5),
  ('Global Development Conference', 'June 15-17, 2026', '9:00 AM - 5:00 PM', 'Convention Center, Washington DC', 'Three-day conference bringing together NGO leaders, policymakers, and experts to discuss sustainable development strategies.', 'Conference', '$300 (early bird $250)', '200 spots remaining', 6);
