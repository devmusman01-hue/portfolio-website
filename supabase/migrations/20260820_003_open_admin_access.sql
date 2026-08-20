/*
# Temporarily open admin access (no login required)

The app's admin panel no longer requires signing in (see src/pages/Admin.tsx
and src/App.tsx). This migration relaxes the previous RLS policies to match:
write access to all content tables, contact message reads, and image
uploads now work for the `anon` role too, not just `authenticated`.

IMPORTANT: this makes every write operation - and reading contact form
submissions - open to anyone holding the public anon key, which is already
exposed in the client bundle. Fine for local development or a private
staging site. Before this becomes a publicly reachable production site,
re-run policies restricted back `TO authenticated` only (see the previous
migration, 20260702135256_001_portfolio_schema.sql, for the original
definitions) and re-add the <ProtectedRoute> login gate in the app.
*/

-- Profile
DROP POLICY IF EXISTS "admin_all_profile" ON profile;
CREATE POLICY "admin_all_profile" ON profile FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);

-- Expertise cards
DROP POLICY IF EXISTS "admin_all_expertise" ON expertise_cards;
CREATE POLICY "admin_all_expertise" ON expertise_cards FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);

-- Projects
DROP POLICY IF EXISTS "admin_all_projects" ON projects;
CREATE POLICY "admin_all_projects" ON projects FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);

-- Skills
DROP POLICY IF EXISTS "admin_all_skills" ON skills;
CREATE POLICY "admin_all_skills" ON skills FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);

-- Experience
DROP POLICY IF EXISTS "admin_all_experience" ON experience;
CREATE POLICY "admin_all_experience" ON experience FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);

-- Education
DROP POLICY IF EXISTS "admin_all_education" ON education;
CREATE POLICY "admin_all_education" ON education FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);

-- Certifications
DROP POLICY IF EXISTS "admin_all_certifications" ON certifications;
CREATE POLICY "admin_all_certifications" ON certifications FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);

-- Contact messages (read/update/delete - insert was already public)
DROP POLICY IF EXISTS "admin_all_contact" ON contact_messages;
CREATE POLICY "admin_all_contact" ON contact_messages FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);

-- Storage: project-images bucket
DROP POLICY IF EXISTS "authenticated_upload_project_images" ON storage.objects;
DROP POLICY IF EXISTS "anon_upload_project_images" ON storage.objects;
CREATE POLICY "anon_upload_project_images" ON storage.objects FOR INSERT TO anon, authenticated WITH CHECK (bucket_id = 'project-images');

DROP POLICY IF EXISTS "authenticated_update_project_images" ON storage.objects;
DROP POLICY IF EXISTS "anon_update_project_images" ON storage.objects;
CREATE POLICY "anon_update_project_images" ON storage.objects FOR UPDATE TO anon, authenticated USING (bucket_id = 'project-images');

DROP POLICY IF EXISTS "authenticated_delete_project_images" ON storage.objects;
DROP POLICY IF EXISTS "anon_delete_project_images" ON storage.objects;
CREATE POLICY "anon_delete_project_images" ON storage.objects FOR DELETE TO anon, authenticated USING (bucket_id = 'project-images');

-- Storage: profile-images bucket
DROP POLICY IF EXISTS "authenticated_upload_profile_images" ON storage.objects;
DROP POLICY IF EXISTS "anon_upload_profile_images" ON storage.objects;
CREATE POLICY "anon_upload_profile_images" ON storage.objects FOR INSERT TO anon, authenticated WITH CHECK (bucket_id = 'profile-images');

DROP POLICY IF EXISTS "authenticated_update_profile_images" ON storage.objects;
DROP POLICY IF EXISTS "anon_update_profile_images" ON storage.objects;
CREATE POLICY "anon_update_profile_images" ON storage.objects FOR UPDATE TO anon, authenticated USING (bucket_id = 'profile-images');

DROP POLICY IF EXISTS "authenticated_delete_profile_images" ON storage.objects;
DROP POLICY IF EXISTS "anon_delete_profile_images" ON storage.objects;
CREATE POLICY "anon_delete_profile_images" ON storage.objects FOR DELETE TO anon, authenticated USING (bucket_id = 'profile-images');
