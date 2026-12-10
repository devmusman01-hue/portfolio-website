/*
# Add Fitwellhub Pakistan experience

Adds the current role at Fitwellhub Pakistan (Sep 2026 - Present) to the
Experience section. It gets the lowest "order" so it shows above
Global Ecommerce Consultants. end_date is NULL, so the site shows "Present".
Safe to run more than once: it skips the insert if this entry already exists.
*/
INSERT INTO experience (role, company, location, start_date, end_date, bullet_points, "order")
SELECT
  'Admin Assistant to BDD',
  'Fitwellhub Pakistan',
  'Lahore, Pakistan',
  'Sep 2026',
  NULL,
  ARRAY[
    'Handle all administrative work for the Business Development Director (BDD) Pakistan, reporting directly to him',
    'Manage field staff records and administration for the Business Development Officers (BDOs) working across the field',
    'Generate official letters and documents for field staff',
    'Manage the company sales portal, including user IDs and access for all field BDOs',
    'Coordinate day-to-day administrative tasks so the business development team runs smoothly'
  ],
  COALESCE((SELECT MIN("order") FROM experience), 1) - 1
WHERE NOT EXISTS (
  SELECT 1 FROM experience WHERE company = 'Fitwellhub Pakistan' AND start_date = 'Sep 2026'
);

-- If the entry was already added with the old, longer title, rename it.
UPDATE experience
SET role = 'Admin Assistant to BDD'
WHERE company = 'Fitwellhub Pakistan'
  AND role = 'Administrative Assistant to Business Development Director';
