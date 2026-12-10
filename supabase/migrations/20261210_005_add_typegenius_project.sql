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
  'A free typing platform with no sign-up needed. Users take WPM and accuracy tests, get smart practice drills built from the keys and words they miss, race other typists live, climb weekly and country leaderboards, play typing games, track progress over time, and earn a certificate at 40+ WPM.',
  'portal',
  'https://typegenius.app',
  NULL,
  ARRAY['Next.js', 'React', 'Tailwind CSS', 'Supabase', 'Supabase Realtime', 'PWA'],
  COALESCE((SELECT MIN("order") FROM projects), 1) - 1
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE title = 'TypeGenius');
