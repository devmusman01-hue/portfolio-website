import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Profile {
  id: string;
  full_name: string;
  role_title: string;
  summary: string | null;
  phone: string | null;
  email: string | null;
  location: string | null;
  cv_url: string | null;
  avatar_url: string | null;
  linkedin_url: string | null;
  github_url: string | null;
  instagram_url: string | null;
  facebook_url: string | null;
}

export type ExpertiseCard = {
  id: string;
  title: string;
  description: string | null;
  icon: string;
  order: number;
  updated_at: string;
};

export type Project = {
  id: string;
  title: string;
  description: string | null;
  category: 'landing_page' | 'portal';
  thumbnail_url: string | null;
  live_url: string | null;
  github_url: string | null;
  tech_stack: string[];
  order: number;
  created_at: string;
  updated_at: string;
};

export type Skill = {
  id: string;
  name: string;
  category: 'web_tech' | 'it_support' | 'soft_skills';
  order: number;
  updated_at: string;
};

export type Experience = {
  id: string;
  role: string;
  company: string;
  location: string | null;
  start_date: string;
  end_date: string | null;
  bullet_points: string[];
  order: number;
  updated_at: string;
};

export type Education = {
  id: string;
  degree: string;
  institution: string;
  start_date: string;
  end_date: string | null;
  order: number;
  updated_at: string;
};

export type Certification = {
  id: string;
  title: string;
  provider: string;
  start_date: string | null;
  end_date: string | null;
  order: number;
  updated_at: string;
};

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string | null;
  message: string;
  created_at: string;
  read: boolean;
};
