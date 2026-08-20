/*
# Restore admin login requirement

Undoes 20260820_003_open_admin_access.sql now that the app's login gate
(<ProtectedRoute> + the auth check in src/pages/Admin.tsx) is back in
place. Write access to all content tables, contact message reads, and
image uploads once again require a signed-in (authenticated) Supabase
session - the `anon` role can no longer perform them.
*/

-- Profile
DROP POLICY IF EXISTS "admin_all_profile" ON profile;
CREATE POLICY "admin_all_profile" ON profile FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Expertise cards
DROP POLICY IF EXISTS "admin_all_expertise" ON expertise_cards;
CREATE POLICY "admin_all_expertise" ON expertise_cards FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Projects
DROP POLICY IF EXISTS "admin_all_projects" ON projects;
CREATE POLICY "admin_all_projects" ON projects FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Skills
DROP POLICY IF EXISTS "admin_all_skills" ON skills;
CREATE POLICY "admin_all_skills" ON skills FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Experience
DROP POLICY IF EXISTS "admin_all_experience" ON experience;
CREATE POLICY "admin_all_experience" ON experience FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Education
DROP POLICY IF EXISTS "admin_all_education" ON education;
CREATE POLICY "admin_all_education" ON education FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Certifications
DROP POLICY IF EXISTS "admin_all_certifications" ON certifications;
CREATE POLICY "admin_all_certifications" ON certifications FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Contact messages (read/update/delete - insert stays public)
DROP POLICY IF EXISTS "admin_all_contact" ON contact_messages;
CREATE POLICY "admin_all_contact" ON contact_messages FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Storage: project-images bucket
DROP POLICY IF EXISTS "anon_upload_project_images" ON storage.objects;
DROP POLICY IF EXISTS "authenticated_upload_project_images" ON storage.objects;
CREATE POLICY "authenticated_upload_project_images" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'project-images');

DROP POLICY IF EXISTS "anon_update_project_images" ON storage.objects;
DROP POLICY IF EXISTS "authenticated_update_project_images" ON storage.objects;
CREATE POLICY "authenticated_update_project_images" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id = 'project-images');

DROP POLICY IF EXISTS "anon_delete_project_images" ON storage.objects;
DROP POLICY IF EXISTS "authenticated_delete_project_images" ON storage.objects;
CREATE POLICY "authenticated_delete_project_images" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'project-images');

-- Storage: profile-images bucket
DROP POLICY IF EXISTS "anon_upload_profile_images" ON storage.objects;
DROP POLICY IF EXISTS "authenticated_upload_profile_images" ON storage.objects;
CREATE POLICY "authenticated_upload_profile_images" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'profile-images');

DROP POLICY IF EXISTS "anon_update_profile_images" ON storage.objects;
DROP POLICY IF EXISTS "authenticated_update_profile_images" ON storage.objects;
CREATE POLICY "authenticated_update_profile_images" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id = 'profile-images');

DROP POLICY IF EXISTS "anon_delete_profile_images" ON storage.objects;
DROP POLICY IF EXISTS "authenticated_delete_profile_images" ON storage.objects;
CREATE POLICY "authenticated_delete_profile_images" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'profile-images');
