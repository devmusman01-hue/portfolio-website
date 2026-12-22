// Case study content for the "View case study" pop-up on project cards.
// Matched to a project by a keyword in its title (case-insensitive).
// Projects without an entry still get a case study built from their
// description and tech stack.
export type CaseStudy = {
  tagline: string;
  challenge: string;
  solution: string;
  features: string[];
  highlights: { value: string; label: string }[];
};

const caseStudies: Record<string, CaseStudy> = {
  testgenius: {
    tagline: 'Free exam preparation for students across Pakistan',
    challenge:
      'Students preparing for NTS, CSS, MDCAT and government job tests had their practice material scattered across books, PDFs and slow websites full of sign-up walls.',
    solution:
      'A fast, free platform where anyone can start practising instantly with no sign-up, organised by exam, subject and the exact job post they are applying for, plus an admin portal to manage questions, articles and job listings.',
    features: [
      'Practice by exam, subject or job post',
      'Instant answers with explanations',
      'Geni, an AI study assistant in English or Urdu',
      'Latest job listings and exam-prep blog',
      'Admin portal with role-based permissions',
      'Mobile-first, works on slow connections',
    ],
    highlights: [
      { value: '198K+', label: 'Practice questions' },
      { value: '57', label: 'Categories' },
      { value: '0', label: 'Sign-ups needed' },
    ],
  },
  typegenius: {
    tagline: 'Measure your typing speed, then get faster',
    challenge:
      'Most typing sites only give you a score. People wanted to know which keys slow them down, practise those specifically, and have proof of their speed for job applications.',
    solution:
      'A typing platform that tests speed and accuracy, then builds practice drills from each person\u2019s weak keys. Accounts are optional, but signing in unlocks a downloadable certificate. Certificates and media are stored on Cloudinary.',
    features: [
      'WPM and accuracy tests',
      'Smart drills built from your weak keys',
      'Live races against other typists',
      'Weekly, monthly and country leaderboards',
      'Typing games and progress charts',
      'Certificates at 40+ WPM (sign-in required)',
    ],
    highlights: [
      { value: '40+', label: 'WPM for a certificate' },
      { value: 'Live', label: 'Typing races' },
      { value: 'Free', label: 'To use' },
    ],
  },
  resumegenius: {
    tagline: 'AI resume builder that beats applicant tracking systems',
    challenge:
      'Job seekers get rejected by automated screening software before a human ever reads their resume, and most resume builders don\u2019t show why.',
    solution:
      'A SaaS resume builder with ATS-safe templates, a live ATS score checker and Spark, an AI assistant that rewrites weak bullet points, with free and paid plans.',
    features: [
      'ATS score checker against any job description',
      'Spark AI rewriting for summaries and bullets',
      'Minimal, Executive and Modern templates',
      'Word and PDF export',
      'Reusable profile for tailored versions',
      'Free, Standard and Premium plans',
    ],
    highlights: [
      { value: '3', label: 'ATS-safe templates' },
      { value: 'AI', label: 'Rewriting' },
      { value: 'SaaS', label: 'Subscription plans' },
    ],
  },
  mail: {
    tagline: 'Open and search huge email archives in the browser',
    challenge:
      'Businesses with years of exported email backups had no easy way to open, browse and search them without installing heavy desktop software.',
    solution:
      'A browser-based email viewer with a familiar Gmail and Outlook-style layout. Files are read on the user\u2019s own device and never uploaded.',
    features: [
      'Import files, folders or .zip archives',
      'Supports .eml, .mbox, .msg and more',
      'Search, filter, sort and star messages',
      'Handles multiple accounts',
      'Private: nothing leaves your device',
    ],
    highlights: [
      { value: '200K', label: 'Emails per account' },
      { value: '6+', label: 'File formats' },
      { value: '100%', label: 'On-device' },
    ],
  },
};

export function getCaseStudy(title: string): CaseStudy | null {
  const key = title.toLowerCase().replace(/\s+/g, '');
  const match = Object.keys(caseStudies).find((k) => key.includes(k));
  return match ? caseStudies[match] : null;
}
