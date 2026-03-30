-- Create where_we_do_content table
CREATE TABLE IF NOT EXISTS where_we_do_content (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  
  -- Scope and Target Areas (Khmer)
  scope_title_km TEXT NOT NULL DEFAULT 'វិសាលភាព និងតំបន់គោលដៅ',
  scope_content_km TEXT NOT NULL,
  
  -- Scope and Target Areas (English)
  scope_title_en TEXT NOT NULL DEFAULT 'Scope and Target Areas',
  scope_content_en TEXT NOT NULL,
  
  -- Target Group (Khmer)
  target_group_title_km TEXT NOT NULL DEFAULT 'ក្រុមគោលដៅ',
  target_group_content_km TEXT NOT NULL,
  
  -- Target Group (English)
  target_group_title_en TEXT NOT NULL DEFAULT 'Target Groups',
  target_group_content_en TEXT NOT NULL,
  
  -- Implementation Approaches (stored as JSONB for flexibility)
  implementation_approaches JSONB NOT NULL DEFAULT '[]'::jsonb,
  
  -- Current statistics
  current_provinces INTEGER NOT NULL DEFAULT 11,
  current_clubs INTEGER NOT NULL DEFAULT 13,
  current_members INTEGER NOT NULL DEFAULT 293,
  current_girls INTEGER NOT NULL DEFAULT 190,
  current_nonbinary INTEGER NOT NULL DEFAULT 3,
  current_indigenous INTEGER NOT NULL DEFAULT 23,
  
  -- Target statistics (5 years)
  target_provinces INTEGER NOT NULL DEFAULT 21,
  target_clubs INTEGER NOT NULL DEFAULT 26,
  target_members INTEGER NOT NULL DEFAULT 450,
  target_girls_percent INTEGER NOT NULL DEFAULT 50,
  target_nonbinary_percent INTEGER NOT NULL DEFAULT 5,
  target_disability_percent INTEGER NOT NULL DEFAULT 5,
  target_indigenous_percent INTEGER NOT NULL DEFAULT 10,
  target_minority_percent INTEGER NOT NULL DEFAULT 5,
  
  -- Province names (current and target)
  current_province_names TEXT[] DEFAULT ARRAY[]::TEXT[],
  target_province_names TEXT[] DEFAULT ARRAY[]::TEXT[],
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  created_by UUID REFERENCES auth.users(id),
  updated_by UUID REFERENCES auth.users(id),
  
  CONSTRAINT where_we_do_content_current_members_check 
    CHECK (current_members >= current_girls + current_nonbinary)
);

-- Enable RLS
ALTER TABLE where_we_do_content ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Allow public read access" ON where_we_do_content
  FOR SELECT USING (true);

CREATE POLICY "Allow authenticated users to insert" ON where_we_do_content
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated users to update" ON where_we_do_content
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated users to delete" ON where_we_do_content
  FOR DELETE USING (auth.role() = 'authenticated');

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_where_we_do_content_created_at ON where_we_do_content(created_at DESC);

-- Insert default content (only if table is empty)
INSERT INTO where_we_do_content (
  scope_content_km,
  scope_content_en,
  target_group_content_km,
  target_group_content_en,
  implementation_approaches,
  current_province_names,
  target_province_names
)
SELECT
  'បច្ចុប្បន្ន ចលនាកុមារ មានសកម្មភាពក្នុង១១ ខេត្ត/រាជធានី ដែលមានសមាជិកសរុប ១៣ក្លឹប/ក្រុម (មានមនុស្សផ្ទាល់ក្នុងក្លឹប/ក្រុម សរុប ២៩៣ នាក់ (ស្រី១៩០នាក់ អ្នកដែលមានអត្តសញ្ញាណយេនឌ័រចម្រុះ៣នាក់) ក្នុងនោះសមាជិកជាជនជាតិដើមភាគតិច ២៣នាក់។ សម្រាប់ ៥ឆ្នាំខាងមុខ ចលនាកុមារគ្រោងនឹងពង្រីកក្រុមគោលដៅ ឱ្យបាន ២១ រាជធានី/ខេត្តក្នុងប្រទេសកម្ពុជា និងគ្រោងពង្រីកបណ្តាញឱ្យបាន ២៦ក្លឹប/ក្រុម (មានសមាជិកផ្ទាល់ប្រមាណ ៤៥០នាក់ (យ៉ាងតិច ស្រី ៥០%, អ្នកដែលមានអត្តសញ្ញាណយេនឌ័រចម្រុះ ៥%) ក្នុងនោះកុមារមានពិការភាព ៥%, កុមារជនជាតិដើមភាគតិច ១០% និងកុមារជនជាតិភាគតិច ៥%។',
  'Currently, CCYMCR operates in 11 provinces/capital, with a total of 13 clubs/groups and 293 direct members (190 girls, 3 non-binary members), among them, 23 members are Indigenous children/youth. Over the next five years, CCYMCR plans to expand its target areas to cover 21 capital/provinces across Cambodia. It also aims to expand its network to 26 clubs/groups, with approximately 450 direct members (at least 50% girls and 5% non-binary members), including at least 5% of children with disabilities, 10% Indigenous children, and 5% children from other ethnic minority groups.',
  'ក្រុមទទួលផលចុងក្រោយរបស់ចលនាកុមារគឺ កុមារនៅកម្ពុជា។ ដើម្បីសម្រេចបំណងនេះ ចលនាកុមារនឹងជ្រើសរើស និងអភិវឌ្ឍសមត្ថភាព តំណាងឬអ្នកដឹកនាំក្លឹប/ក្រុមយុវជននិងកុមារ (ចំណេះ ជំនាញ ផ្សារភ្ជាប់ទំនាក់ទំនង...) ដើម្បីពង្រឹងទំនុកចិត្តឬភាពអង់អាចរបស់គេ ក្នុងការកៀរគរនិងដឹកនាំសមាជិកធ្វើសកម្មភាព។ បុគ្គលិកឬអ្នកស្ម័គ្រចិត្តពីចលនាកុមារ នឹងសហការជាមួយតំណាងឬអ្នកដឹកនាំក្រុមយុវជននិងកុមារ ក្នុងការធ្វើសកម្មភាពក្នុងសហគមន៍ ថ្នាក់ក្រោមជាតិ និងថ្នាក់ជាតិ។',
  'The ultimate beneficiaries of CCYMCR are children in Cambodia. To achieve this, CCYMCR will select and strengthen the capacities of representatives or leaders of children''s and youth clubs/groups (knowledge, skills, networking, etc.) to boost their confidence in mobilizing and leading members to take actions. Staff members or volunteers of the CCYMCR will collaborate with these representatives or youth/children leaders in carrying out activities at community, subnational, and national levels.',
  '[
    {
      "number": 1,
      "approach_en": "Rights-Based Approach",
      "approach_km": "វិធីសាស្រ្តផ្អែកលើសិទ្ធិ",
      "description_en": "Strengthen awareness among children and youth about their eligible rights, and encourage duty-bearers to fulfill and respect those rights.",
      "description_km": "ពង្រឹងការយល់ដឹងក្នុងចំណោមកុមារ និងយុវជនអំពីសិទ្ធិរបស់ពួកគេ និងលើកទឹកចិត្តអ្នកទទួលខុសត្រូវឱ្យបំពេញ និងគោរពសិទ្ធិទាំងនោះ។"
    },
    {
      "number": 2,
      "approach_en": "Evidence-Based Advocacy",
      "approach_km": "ការតស៊ូមតិផ្អែកលើភស្តុតាង",
      "description_en": "Collect information, cases, stories, and issues, and document them as evidences to support advocacy actions.",
      "description_km": "ប្រមូលព័ត៌មាន ករណី រឿងរ៉ាវ និងបញ្ហា ហើយរៀបចំជាភស្តុតាងដើម្បីគាំទ្រសកម្មភាពតស៊ូមតិ។"
    },
    {
      "number": 3,
      "approach_en": "Networking and Partnerships",
      "approach_km": "បណ្តាញ និងភាពជាដៃគូ",
      "description_en": "Work through networks and collaborate with partners to build common voices and support actions for child rights.",
      "description_km": "ធ្វើការតាមរយៈបណ្តាញ និងសហការជាមួយដៃគូដើម្បីបង្កើតសម្លេងរួម និងគាំទ្រសកម្មភាពសម្រាប់សិទ្ធិកុមារ។"
    },
    {
      "number": 4,
      "approach_en": "Child- and Youth-Led Initiatives",
      "approach_km": "គំនិតផ្តួចផ្តើមដឹកនាំដោយកុមារ និងយុវជន",
      "description_en": "Encourage and promote ownership of initiatives by children and youth, providing technical support as needed.",
      "description_km": "លើកទឹកចិត្ត និងជំរុញកម្មសិទ្ធិនៃគំនិតផ្តួចផ្តើមដោយកុមារ និងយុវជន ដោយផ្តល់ការគាំទ្រផ្នែកបច្ចេកទេសតាមតម្រូវការ។"
    },
    {
      "number": 5,
      "approach_en": "Media Approach",
      "approach_km": "វិធីសាស្រ្តប្រព័ន្ធផ្សព្វផ្សាយ",
      "description_en": "Use media platforms to voice concerns and communicate key messages to a wide audience.",
      "description_km": "ប្រើប្រាស់វេទិកាប្រព័ន្ធផ្សព្វផ្សាយដើម្បីបង្ហាញការព្រួយបារម្ភ និងទំនាក់ទំនងសារសំខាន់ៗទៅកាន់ទស្សនិកជនទូលំទូលាយ។"
    },
    {
      "number": 6,
      "approach_en": "Capacity Development Approach",
      "approach_km": "វិធីសាស្រ្តអភិវឌ្ឍសមត្ថភាព",
      "description_en": "Strengthen knowledge, skills, and networks in order to build confidence and empowerment.",
      "description_km": "ពង្រឹងចំណេះដឹង ជំនាញ និងបណ្តាញដើម្បីបង្កើតទំនុកចិត្ត និងការផ្តល់អំណាច។"
    },
    {
      "number": 7,
      "approach_en": "Inclusive Approach",
      "approach_km": "វិធីសាស្រ្តគ្របដណ្តប់",
      "description_en": "Ensure the inclusion of children with disabilities, Indigenous children, non-binary children, and other children/youth who are often marginalized or receive limited social attention.",
      "description_km": "ធានាការបញ្ចូលកុមារពិការ កុមារជនជាតិដើមភាគតិច កុមារមិនមែនប្រុសស្រី និងកុមារ/យុវជនផ្សេងទៀតដែលតែងតែត្រូវបានកម្រិតខាងសង្គម ឬទទួលបានការយកចិត្តទុកដាក់ពីសង្គមតិចតួច។"
    }
  ]'::jsonb,
  ARRAY[]::TEXT[],
  ARRAY[]::TEXT[]
WHERE NOT EXISTS (SELECT 1 FROM where_we_do_content);
