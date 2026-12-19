/*
# Add TypeGenius project

Adds TypeGenius (https://typegenius.app) to the Projects section under
"Portals/Web Apps". It gets the lowest "order" so it shows first.
Safe to run more than once: it skips the insert if a project with this
title already exists.
*/
INSERT INTO projects (title, description, category, live_url, github_url, tech_stack, "order")
SELECT
  'TypeGenius',
  'A typing platform with WPM and accuracy tests, smart practice drills built from the keys and words users miss, live races, leaderboards, typing games and progress tracking. Accounts are optional, but signing in is required to earn a certificate at 40+ WPM. Certificate PDFs and media are stored on Cloudinary.',
  'portal',
  'https://typegenius.app',
  NULL,
  ARRAY['Next.js', 'React', 'Tailwind CSS', 'Supabase', 'Supabase Realtime', 'Cloudinary', 'PWA'],
  COALESCE((SELECT MIN("order") FROM projects), 1) - 1
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE title = 'TypeGenius');

-- If TypeGenius was already added, bring its description and tech stack up to date.
UPDATE projects SET
  description = 'A typing platform with WPM and accuracy tests, smart practice drills built from the keys and words users miss, live races, leaderboards, typing games and progress tracking. Accounts are optional, but signing in is required to earn a certificate at 40+ WPM. Certificate PDFs and media are stored on Cloudinary.',
  tech_stack = ARRAY['Next.js', 'React', 'Tailwind CSS', 'Supabase', 'Supabase Realtime', 'Cloudinary', 'PWA']
WHERE title = 'TypeGenius';
