/*
# Portfolio Website Database Schema

1. New Tables
- `profile`: Single-row table for site owner's profile (name, role, summary, contact info, social links, CV/Avatar URLs)
- `expertise_cards`: Three expertise area cards (Web Dev, IT Support, Systems/Network) with icons and descriptions
- `projects`: Portfolio projects with title, description, category (landing_page/portal), thumbnail, URLs, tech stack
- `skills`: Skills grouped by category (web_tech/it_support/soft_skills)
- `experience`: Work experience timeline with bullet points
- `education`: Education history
- `certifications`: Professional certifications
- `contact_messages`: Contact form submissions from visitors

2. Storage
- Creates `project-images` storage bucket for project thumbnails
- Creates `profile-images` storage bucket for avatar and CV uploads

3. Security (RLS)
- Public read access on all content tables (profile, expertise_cards, projects, skills, experience, education, certifications)
- Insert-only public access on contact_messages (anyone can submit, only admin can read)
- All write/update/delete operations restricted to authenticated admin users
*/

-- Profile table (single row for site owner)
CREATE TABLE IF NOT EXISTS profile (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL DEFAULT 'Muhammad Usman',
  role_title text NOT NULL DEFAULT 'Web Developer | IT Support Specialist',
  summary text,
  phone text DEFAULT '0330 600 7684',
  email text DEFAULT 'usmananees040@gmail.com',
  location text DEFAULT 'Kot Addu, Pakistan',
  cv_url text,
  avatar_url text,
  linkedin_url text,
  github_url text,
  instagram_url text,
  updated_at timestamptz DEFAULT now()
);

-- Expertise cards (3 cards: Web Dev, IT Support, Systems/Network)
CREATE TABLE IF NOT EXISTS expertise_cards (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  icon text DEFAULT 'code',
  "order" int DEFAULT 0,
  updated_at timestamptz DEFAULT now()
);

-- Projects portfolio
CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  category text NOT NULL CHECK (category IN ('landing_page', 'portal')),
  thumbnail_url text,
  live_url text,
  github_url text,
  tech_stack text[] DEFAULT '{}',
  "order" int DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Skills grouped by category
CREATE TABLE IF NOT EXISTS skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL CHECK (category IN ('web_tech', 'it_support', 'soft_skills')),
  "order" int DEFAULT 0,
  updated_at timestamptz DEFAULT now()
);

-- Work experience timeline
CREATE TABLE IF NOT EXISTS experience (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  role text NOT NULL,
  company text NOT NULL,
  location text,
  start_date text NOT NULL,
  end_date text,
  bullet_points text[] DEFAULT '{}',
  "order" int DEFAULT 0,
  updated_at timestamptz DEFAULT now()
);

-- Education history
CREATE TABLE IF NOT EXISTS education (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  degree text NOT NULL,
  institution text NOT NULL,
  start_date text NOT NULL,
  end_date text,
  "order" int DEFAULT 0,
  updated_at timestamptz DEFAULT now()
);

-- Certifications
CREATE TABLE IF NOT EXISTS certifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  provider text NOT NULL,
  start_date text,
  end_date text,
  "order" int DEFAULT 0,
  updated_at timestamptz DEFAULT now()
);

-- Contact form submissions
CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  subject text,
  message text NOT NULL,
  created_at timestamptz DEFAULT now(),
  read boolean DEFAULT false
);

-- Enable RLS on all tables
ALTER TABLE profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE expertise_cards ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE experience ENABLE ROW LEVEL SECURITY;
ALTER TABLE education ENABLE ROW LEVEL SECURITY;
ALTER TABLE certifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Profile policies (public read, admin write)
DROP POLICY IF EXISTS "public_read_profile" ON profile;
CREATE POLICY "public_read_profile" ON profile FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "admin_all_profile" ON profile;
CREATE POLICY "admin_all_profile" ON profile FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Expertise cards policies (public read, admin write)
DROP POLICY IF EXISTS "public_read_expertise" ON expertise_cards;
CREATE POLICY "public_read_expertise" ON expertise_cards FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "admin_all_expertise" ON expertise_cards;
CREATE POLICY "admin_all_expertise" ON expertise_cards FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Projects policies (public read, admin write)
DROP POLICY IF EXISTS "public_read_projects" ON projects;
CREATE POLICY "public_read_projects" ON projects FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "admin_all_projects" ON projects;
CREATE POLICY "admin_all_projects" ON projects FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Skills policies (public read, admin write)
DROP POLICY IF EXISTS "public_read_skills" ON skills;
CREATE POLICY "public_read_skills" ON skills FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "admin_all_skills" ON skills;
CREATE POLICY "admin_all_skills" ON skills FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Experience policies (public read, admin write)
DROP POLICY IF EXISTS "public_read_experience" ON experience;
CREATE POLICY "public_read_experience" ON experience FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "admin_all_experience" ON experience;
CREATE POLICY "admin_all_experience" ON experience FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Education policies (public read, admin write)
DROP POLICY IF EXISTS "public_read_education" ON education;
CREATE POLICY "public_read_education" ON education FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "admin_all_education" ON education;
CREATE POLICY "admin_all_education" ON education FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Certifications policies (public read, admin write)
DROP POLICY IF EXISTS "public_read_certifications" ON certifications;
CREATE POLICY "public_read_certifications" ON certifications FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "admin_all_certifications" ON certifications;
CREATE POLICY "admin_all_certifications" ON certifications FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Contact messages policies (public insert, admin read/update)
DROP POLICY IF EXISTS "public_insert_contact" ON contact_messages;
CREATE POLICY "public_insert_contact" ON contact_messages FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_all_contact" ON contact_messages;
CREATE POLICY "admin_all_contact" ON contact_messages FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Create storage buckets
INSERT INTO storage.buckets (id, name, public) VALUES ('project-images', 'project-images', true) ON CONFLICT (id) DO NOTHING;
INSERT INTO storage.buckets (id, name, public) VALUES ('profile-images', 'profile-images', true) ON CONFLICT (id) DO NOTHING;

-- Storage policies for project-images bucket
DROP POLICY IF EXISTS "public_read_project_images" ON storage.objects;
CREATE POLICY "public_read_project_images" ON storage.objects FOR SELECT TO anon, authenticated USING (bucket_id = 'project-images');

DROP POLICY IF EXISTS "authenticated_upload_project_images" ON storage.objects;
CREATE POLICY "authenticated_upload_project_images" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'project-images');

DROP POLICY IF EXISTS "authenticated_update_project_images" ON storage.objects;
CREATE POLICY "authenticated_update_project_images" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id = 'project-images');

DROP POLICY IF EXISTS "authenticated_delete_project_images" ON storage.objects;
CREATE POLICY "authenticated_delete_project_images" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'project-images');

-- Storage policies for profile-images bucket
DROP POLICY IF EXISTS "public_read_profile_images" ON storage.objects;
CREATE POLICY "public_read_profile_images" ON storage.objects FOR SELECT TO anon, authenticated USING (bucket_id = 'profile-images');

DROP POLICY IF EXISTS "authenticated_upload_profile_images" ON storage.objects;
CREATE POLICY "authenticated_upload_profile_images" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'profile-images');

DROP POLICY IF EXISTS "authenticated_update_profile_images" ON storage.objects;
CREATE POLICY "authenticated_update_profile_images" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id = 'profile-images');

DROP POLICY IF EXISTS "authenticated_delete_profile_images" ON storage.objects;
CREATE POLICY "authenticated_delete_profile_images" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'profile-images');

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_projects_category ON projects(category);
CREATE INDEX IF NOT EXISTS idx_projects_order ON projects("order");
CREATE INDEX IF NOT EXISTS idx_skills_category ON skills(category);
CREATE INDEX IF NOT EXISTS idx_skills_order ON skills("order");
CREATE INDEX IF NOT EXISTS idx_experience_order ON experience("order");
CREATE INDEX IF NOT EXISTS idx_education_order ON education("order");
CREATE INDEX IF NOT EXISTS idx_certifications_order ON certifications("order");
CREATE INDEX IF NOT EXISTS idx_contact_messages_created ON contact_messages(created_at DESC);