/*
# Seed Initial Portfolio Data

Populates all tables with Muhammad Usman's actual content:
1. Profile: Full name, role, summary, contact info, social links
2. Expertise cards: Web Development, IT Support, Systems/Network Administration
3. Skills: All skills grouped by category
4. Experience: Two positions with full bullet points
5. Education: Three entries
6. Certifications: Two certifications
7. Sample projects: 2 placeholder projects to demonstrate the card layout
*/

-- Insert profile data
INSERT INTO profile (full_name, role_title, summary, phone, email, location, linkedin_url, github_url, instagram_url)
VALUES (
  'Muhammad Usman',
  'Web Developer | IT Support Specialist',
  'A dedicated IT professional and web developer with hands-on experience in providing technical support, systems administration, and building modern web applications. Passionate about leveraging technology to solve real-world problems and continuously expanding my skill set in full-stack development.',
  '0330 600 7684',
  'usmananees040@gmail.com',
  'Kot Addu, Pakistan',
  'https://www.linkedin.com/in/muhammad-usman',
  'https://github.com/muhammadusman',
  'https://www.instagram.com/muhammad.usman'
) ON CONFLICT DO NOTHING;

-- Insert expertise cards
INSERT INTO expertise_cards (title, description, icon, "order") VALUES
('Web Development', 'Building responsive, modern web applications using React, TypeScript, and the MERN stack. Experienced in creating intuitive user interfaces and robust backend integrations.', 'code', 1),
('IT Support', 'Providing comprehensive hardware and software troubleshooting, user onboarding, and technical assistance to ensure smooth operations across organizations.', 'monitor', 2),
('Systems & Network Administration', 'Managing computer systems, network infrastructure, and CCTV surveillance systems to maintain consistent performance and security.', 'server', 3) ON CONFLICT DO NOTHING;

-- Insert skills
INSERT INTO skills (name, category, "order") VALUES
-- Web Technologies
('HTML5', 'web_tech', 1),
('CSS3', 'web_tech', 2),
('JavaScript ES6+', 'web_tech', 3),
('PHP', 'web_tech', 4),
('React.js', 'web_tech', 5),
('Bootstrap', 'web_tech', 6),
('MERN Stack', 'web_tech', 7),
('TypeScript', 'web_tech', 8),
-- IT Support
('Hardware/Software Support', 'it_support', 1),
('Systems Management', 'it_support', 2),
('CCTV Surveillance', 'it_support', 3),
('User Onboarding', 'it_support', 4),
('Network Basics', 'it_support', 5),
-- Soft Skills
('Problem Solving', 'soft_skills', 1),
('Team Collaboration', 'soft_skills', 2),
('Communication', 'soft_skills', 3),
('Time Management', 'soft_skills', 4) ON CONFLICT DO NOTHING;

-- Insert experience
INSERT INTO experience (role, company, location, start_date, end_date, bullet_points, "order") VALUES
(
  'Executive Assistant – IT',
  'Global Ecommerce Consultants',
  'Multan, Pakistan',
  'Feb 2025',
  'Jun 2026',
  ARRAY[
    'Provided day-to-day IT support to staff including hardware/software troubleshooting and issue resolution',
    'Managed and maintained computer systems and network infrastructure ensuring consistent performance and uptime',
    'Administered and monitored CCTV camera surveillance systems across all company premises',
    'Coordinated IT-related administrative tasks and supported smooth technology operations company-wide',
    'Assisted in onboarding new users, configuring workstations, peripherals, and software environments'
  ],
  1
),
(
  'Web Development Intern',
  'Developers Point',
  NULL,
  'May 2023',
  'Nov 2023',
  ARRAY[
    'Developed and maintained responsive web pages using HTML, CSS, JavaScript, and PHP',
    'Collaborated with the development team on client projects and real-world web applications',
    'Gained practical experience in front-end design, back-end integration, and version control',
    'Awarded Course Completion Certificate and Internship Letter upon successful completion'
  ],
  2
) ON CONFLICT DO NOTHING;

-- Insert education
INSERT INTO education (degree, institution, start_date, end_date, "order") VALUES
('BS Information Technology', 'MNS University of Agriculture, Multan', '2021', '2025', 1),
('Intermediate — FSc', 'Superior Group of Colleges, Kot Addu Campus', '2019', '2021', 2),
('Matriculation — SSC', 'Ghalib Science Secondary School', '2017', '2019', 3) ON CONFLICT DO NOTHING;

-- Insert certifications
INSERT INTO certifications (title, provider, start_date, end_date, "order") VALUES
('MERN Stack Development', 'Tech Nexus Virtual University', 'Oct 2024', 'Jan 2025', 1),
('Certificate in IT (CIT)', 'NAVTTC', 'Mar 2024', 'May 2024', 2) ON CONFLICT DO NOTHING;

-- Insert sample placeholder projects
INSERT INTO projects (title, description, category, live_url, github_url, tech_stack, "order") VALUES
(
  'Portfolio Website',
  'A modern, responsive portfolio website built with React and Supabase. Features smooth animations, contact form, and full admin panel for content management.',
  'portal',
  'https://example.com',
  'https://github.com/example/portfolio',
  ARRAY['React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
  1
),
(
  'E-Commerce Landing Page',
  'A sleek landing page for an e-commerce platform with product showcases, testimonials, and conversion-optimized design.',
  'landing_page',
  'https://example.com/landing',
  NULL,
  ARRAY['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
  2
) ON CONFLICT DO NOTHING;