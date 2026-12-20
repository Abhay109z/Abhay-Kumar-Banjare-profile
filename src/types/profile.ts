export type AccentKey = 'cobalt' | 'teal' | 'graphite' | 'cinnabar';

export type AvatarMode = 'photo' | 'upload' | 'monogram';

export type ThemeMode = 'light' | 'dark';

export interface SkillItem {
  id: string;
  indexLabel: string;
  name: string;
  years: string;
  category: string;
  summary: string;
  tools: string;
  projectTitle: string;
  projectUrl?: string;
  projectOutcome: string;
  image: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  liveUrl: string;
  summary: string;
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  expected: string;
}

export interface SkillGroup {
  label: string;
  items: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  url?: string;
}

export interface ProfileMetrics {
  experience: string;
  shipped: string;
  focus: string;
  availability: string;
}

export interface ProfileData {
  name: string;
  role: string;
  bio: string;
  location: string;
  timezone: string;
  email: string;
  phone: string;
  website: string;
  github: string;
  linkedin: string;
  resumeUrl?: string;
  avatarMode: AvatarMode;
  portraitUrl: string;
  customAvatarDataUrl: string | null;
  accent: AccentKey;
  metrics: ProfileMetrics;
  skills: [SkillItem, SkillItem, SkillItem];
  experience: ExperienceItem[];
  education: EducationItem;
  toolkit: SkillGroup[];
}
