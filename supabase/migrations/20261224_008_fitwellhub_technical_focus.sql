/*
# Reword the Fitwellhub role to lead with the technical work

The site is positioned around web development, so this role now opens
with the systems side of the job (running the company sales portal and
user access) before the admin duties. The job title itself is unchanged.
Safe to run more than once.
*/
UPDATE experience
SET bullet_points = ARRAY[
  'Run the company sales portal: create and manage user IDs and access for all field Business Development Officers (BDOs)',
  'Keep field staff records and data organised and up to date across the business development team',
  'Generate official letters and documents for field staff',
  'Handle administrative work for the Business Development Director (BDD) Pakistan, reporting directly to him'
]
WHERE company = 'Fitwellhub Pakistan' AND start_date = 'Sep 2026';
