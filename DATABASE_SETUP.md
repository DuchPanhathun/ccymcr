# Database Setup Instructions

## Running the SQL Migrations

You need to run the SQL migration files in your Supabase dashboard to create the necessary tables.

### Steps:

1. **Go to Supabase Dashboard**
   - Visit: https://supabase.com/dashboard
   - Navigate to your project: https://tkibtxobaqfglrbrgceb.supabase.co

2. **Open SQL Editor**
   - Click on "SQL Editor" in the left sidebar
   - Click "New query"

3. **Run Migration 001 (Hero Content)**
   - Copy the contents of `supabase/migrations/001_create_hero_content.sql`
   - Paste into the SQL Editor
   - Click "Run" (or press Cmd/Ctrl + Enter)

4. **Run Migration 002 (Metrics)**
   - Copy the contents of `supabase/migrations/002_create_metrics.sql`
   - Paste into the SQL Editor
   - Click "Run" (or press Cmd/Ctrl + Enter)

5. **Run Migration 003 (Programs)**
   - Copy the contents of `supabase/migrations/003_create_programs.sql`
   - Paste into the SQL Editor
   - Click "Run" (or press Cmd/Ctrl + Enter)

6. **Run Migration 004 (Update Programs Schema)**
   - Copy the contents of `supabase/migrations/004_update_programs_schema.sql`
   - Paste into the SQL Editor
   - Click "Run" (or press Cmd/Ctrl + Enter)

7. **Run Migration 005 (Program Categories)**
   - Copy the contents of `supabase/migrations/005_create_program_categories.sql`
   - Paste into the SQL Editor
   - Click "Run" (or press Cmd/Ctrl + Enter)

8. **Run Migration 006 (News Stories)**
   - Copy the contents of `supabase/migrations/006_create_news_stories.sql`
   - Paste into the SQL Editor
   - Click "Run" (or press Cmd/Ctrl + Enter)

9. **Run Migration 007 (Update News Stories Schema)**
   - Copy the contents of `supabase/migrations/007_update_news_stories_schema.sql`
   - Paste into the SQL Editor
   - Click "Run" (or press Cmd/Ctrl + Enter)

10. **Run Migration 008 (Add Page to Hero Content)**
   - Copy the contents of `supabase/migrations/008_add_page_to_hero_content.sql`
   - Paste into the SQL Editor
   - Click "Run" (or press Cmd/Ctrl + Enter)

11. **Run Migration 009 (Create About Content)**
   - Copy the contents of `supabase/migrations/009_create_about_content.sql`
   - Paste into the SQL Editor
   - Click "Run" (or press Cmd/Ctrl + Enter)

12. **Run Migration 010 (Create Team Members)**
   - Copy the contents of `supabase/migrations/010_create_team_members.sql`
   - Paste into the SQL Editor
   - Click "Run" (or press Cmd/Ctrl + Enter)

13. **Run Migration 011 (Create Timeline Milestones)**
   - Copy the contents of `supabase/migrations/011_create_timeline_milestones.sql`
   - Paste into the SQL Editor
   - Click "Run" (or press Cmd/Ctrl + Enter)

### Verify Tables Created

After running the migrations, verify the tables exist:

```sql
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public';
```

You should see:
- `hero_content`
- `metrics`
- `programs`
- `news_stories`
- `about_content`
- `team_members`
- `timeline_milestones`

### Test the Data

Check if default data was inserted:

```sql
-- Check hero content
SELECT * FROM hero_content;

-- Check metrics
SELECT * FROM metrics ORDER BY display_order;

-- Check programs
SELECT * FROM programs ORDER BY display_order;

-- Check news stories
SELECT * FROM news_stories ORDER BY published_at DESC;

-- Check about content
SELECT * FROM about_content;

-- Check team members
SELECT * FROM team_members ORDER BY display_order;

-- Check timeline milestones
SELECT * FROM timeline_milestones ORDER BY display_order;
```

## Features Now Available

### 1. Editable Hero Section
- Hover over the hero section when logged in to see the edit icon
- Click to edit title, subtitle, and button text/links
- Changes are saved to Supabase

### 2. Editable Metrics Section
- Hover over the metrics section when logged in to see the edit icon
- Click to edit each metric's value, suffix, and label
- Changes are saved individually to Supabase

### 3. Editable Programs Section (Full CRUD)
- Hover over the programs section when logged in to see the edit icon
- Click to enter edit mode
- **Add New**: Click the "Add New Program" card to create a program
- **Edit**: Click the edit icon on any program card to modify it
- **Delete**: Click the delete icon on any program card to remove it
- All changes are saved to Supabase in real-time
- Available on both homepage (`/`) and programs page (`/programs`)
- Programs page includes category filtering that works with Supabase data

### 4. Editable News Section (Full CRUD)
- Hover over the news section when logged in to see the edit icon
- Click to enter edit mode
- **Add New**: Click the "Add New Story" card to create a news story
- **Edit**: Click the edit icon on any news card to modify it
- **Delete**: Click the delete icon on any news card to remove it
- All changes are saved to Supabase in real-time
- Available on both homepage (`/`) and news page (`/news`)

### 5. Editable About Page Hero Section
- Hover over the hero section on the about page when logged in to see the edit icon
- Click to edit title and subtitle
- Changes are saved to Supabase
- Supports "centered" variant for the about page

### 6. Editable About Content Section
- Hover over the "Our Story" section when logged in to see the edit icon
- Click to edit:
  - Story eyebrow and title
  - Three paragraphs of story content
  - Our Approach card (title and description)
  - Our Values card (title and description)
  - Our Impact card (title and description)
- All changes are saved to Supabase

### 7. Editable Team Members Section (Full CRUD)
- Hover over the team section on the about page when logged in to see the edit icon
- Click to enter edit mode
- **Add New**: Click the "Add New Team Member" card to create a team member
- **Edit**: Click the edit icon on any team member card to modify:
  - Name, role, bio
  - Image URL
  - LinkedIn, Twitter, Email links
  - Display order
- **Delete**: Click the delete icon on any team member card to remove it
- All changes are saved to Supabase in real-time

### Authentication Required
- Only authenticated users can see the edit icons
- Only authenticated users can save changes
- Anyone can view the content (public)

## Testing

1. Visit http://localhost:3000
2. You should see the hero and metrics sections
3. Log in via /login
4. Hover over sections to see edit icons appear
5. Click edit icons to modify content
6. Changes save to Supabase in real-time
