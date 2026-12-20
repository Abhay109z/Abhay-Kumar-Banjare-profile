import type { AccentKey, ProfileData } from '../types/profile';

export const DEFAULT_PORTRAIT_URL =
  '/assets/aistudio/PHOTO-2026-12-20-13-17-35_54d2ffef.jpg';

export const DEFAULT_RESUME_URL =
  '/assets/aistudio/ABHAY_KUMAR_BANJARE_RESUME_86d69661.pdf';

export const SKILL_IMAGES = {
  workspace: '/src/assets/images/skill_workspace_editorial_1797751945477.jpg',
  mobile: '/src/assets/images/skill_mobile_editorial_1797751946090.jpg',
  systems: '/src/assets/images/skill_systems_editorial_1797751943565.jpg',
};

// Bumped to v2 so previously cached placeholder data is replaced cleanly by Abhay's resume data
export const STORAGE_KEY_PROFILE = 'avefold_profile_data_v2';
export const STORAGE_KEY_THEME = 'avefold_profile_theme';

export const ACCENT_OPTIONS: Array<{
  key: AccentKey;
  label: string;
  swatchLight: string;
  swatchDark: string;
}> = [
  { key: 'cobalt', label: 'Sapphire', swatchLight: '#1D4ED8', swatchDark: '#2563EB' },
  { key: 'teal', label: 'Deep Teal', swatchLight: '#0F766E', swatchDark: '#0D9488' },
  { key: 'graphite', label: 'Slate', swatchLight: '#1E293B', swatchDark: '#3B82F6' },
  { key: 'cinnabar', label: 'Burgundy', swatchLight: '#9F1239', swatchDark: '#E11D48' },
];

export const TIMEZONE_OPTIONS: Array<{ value: string; label: string }> = [
  { value: 'Asia/Kolkata', label: 'Raipur / India (IST, UTC+5:30)' },
  { value: 'America/Los_Angeles', label: 'San Francisco (PT)' },
  { value: 'America/New_York', label: 'New York (ET)' },
  { value: 'Europe/London', label: 'London (GMT/BST)' },
  { value: 'Europe/Berlin', label: 'Berlin (CET/CEST)' },
  { value: 'Asia/Singapore', label: 'Singapore (SGT)' },
  { value: 'Asia/Tokyo', label: 'Tokyo (JST)' },
];

export const DEFAULT_PROFILE: ProfileData = {
  name: 'Abhay Kumar Banjare',
  role: 'Backend & Full-Stack Software Engineer',
  bio: 'B.Tech (Honours) Computer Science student specializing in Artificial Intelligence, with hands-on experience building Go backend services, REST APIs, event-driven systems, MongoDB databases, and responsive React dashboards.',
  location: 'Raipur, Chhattisgarh',
  timezone: 'Asia/Kolkata',
  email: 'abhayk78554@gmail.com',
  phone: '+91 93031 33950',
  website: '',
  github: 'https://github.com/Abhay109z',
  linkedin: 'https://www.linkedin.com/in/abhay-kumar-a1b098242',
  resumeUrl: DEFAULT_RESUME_URL,
  avatarMode: 'photo',
  portraitUrl: DEFAULT_PORTRAIT_URL,
  customAvatarDataUrl: null,
  accent: 'cobalt',
  metrics: {
    experience: 'B.Tech (Hons) CS & AI',
    shipped: '3 Live Deployments',
    focus: 'Go & Distributed Systems',
    availability: 'Graduating 2028',
  },
  skills: [
    {
      id: 'skill-1',
      indexLabel: '01',
      name: 'Go & Backend Engineering',
      years: 'Concurrency & APIs',
      category: 'Backend & Databases',
      summary:
        'Concurrent backend services in Go (Golang), RESTful API design, Node.js, MongoDB, third-party webhook integrations, and tamper-proof HMAC-signed event delivery with dead-letter queues.',
      tools: 'Go (Golang) · Node.js · MongoDB · REST APIs · HMAC Webhooks',
      projectTitle: 'AdPulse — Enterprise Ad-Tech Monetization & Telemetry Engine',
      projectUrl: 'https://ad-pulse-qchh.vercel.app/',
      projectOutcome:
        'Built a real-time EWMA Z-score anomaly detection engine, bounded-channel Go telemetry ingestion without data loss or backpressure failures, cohort root-cause diagnostics, and HMAC-signed webhook delivery with DLQ.',
      image: SKILL_IMAGES.systems,
    },
    {
      id: 'skill-2',
      indexLabel: '02',
      name: 'Distributed Systems & Kafka',
      years: 'Reliability & Scale',
      category: 'Systems & Data',
      summary:
        'Apache Kafka event pipelines, ACID-compliant inventory and seat locking, concurrency control, Saga transaction orchestration, and system design fundamentals without fragile distributed locks.',
      tools: 'Apache Kafka · ACID Transactions · Saga Pattern · SQL · System Design',
      projectTitle: 'RedRoute — High-Concurrency Transit & Seat Booking Engine',
      projectUrl: 'https://redroute-tqew.onrender.com/',
      projectOutcome:
        'Designed atomic distributed seat-locking to prevent double-booking, real-time GPS fleet telemetry with live arrival estimates, dynamic demand-based fare pricing, and Saga-based consistency across booking, payment, and inventory.',
      image: SKILL_IMAGES.mobile,
    },
    {
      id: 'skill-3',
      indexLabel: '03',
      name: 'React & Full-Stack Interfaces',
      years: 'TypeScript & UI',
      category: 'Frontend Engineering',
      summary:
        'Responsive React.js dashboards, TypeScript/JavaScript interfaces, semantic HTML5 & CSS3 layouts, low-latency storefronts, and production deployments on Vercel and Render.',
      tools: 'React.js · TypeScript · JavaScript · HTML5 · CSS3 · Vercel',
      projectTitle: 'SwiftCart — Hyper-Local 10-Minute Quick Commerce Platform',
      projectUrl: 'https://swiftcart-rouge.vercel.app/',
      projectOutcome:
        'Built a responsive low-latency quick-commerce storefront paired with live GPS delivery tracking, concurrency-safe ACID inventory locking against overselling, and asynchronous Apache Kafka order-to-delivery pipelines.',
      image: SKILL_IMAGES.workspace,
    },
  ],
  experience: [
    {
      id: 'proj-adpulse',
      period: 'Live Project',
      role: 'AdPulse',
      company: 'Enterprise Ad-Tech Monetization & Telemetry Engine',
      location: 'Go · Webhooks · DLQ',
      url: 'https://ad-pulse-qchh.vercel.app/',
      summary:
        'Real-time EWMA Z-score anomaly surveillance, bounded-channel Go ingestion for high-volume telemetry, cohort-based root-cause diagnostics (publisher, geography, ad unit), and HMAC-signed webhooks with dead-letter queues.',
    },
    {
      id: 'proj-swiftcart',
      period: 'Live Project',
      role: 'SwiftCart',
      company: 'Hyper-Local 10-Minute Quick Commerce Platform',
      location: 'Kafka · ACID · React',
      url: 'https://swiftcart-rouge.vercel.app/',
      summary:
        'Sub-10-minute delivery tracking with live GPS updates, high-concurrency ACID-compliant inventory locking to eliminate overselling, Apache Kafka event decoupling across services, and a fast responsive storefront.',
    },
    {
      id: 'proj-redroute',
      period: 'Live Project',
      role: 'RedRoute',
      company: 'High-Concurrency Transit & Seat Booking Engine',
      location: 'Saga · GPS · Concurrency',
      url: 'https://redroute-tqew.onrender.com/',
      summary:
        'Distributed atomic seat-locking eliminating double-booking under simultaneous requests, real-time GPS fleet telemetry and ETAs, demand-based dynamic pricing engine, and Saga transactions across booking, payment, and inventory.',
    },
  ],
  education: {
    degree: 'B.Tech (Honours), Computer Science — Specialization in Artificial Intelligence',
    institution: 'University Teaching Department, Chhattisgarh Swami Vivekanand Technical University, Bhilai',
    expected: 'Expected 2028',
  },
  toolkit: [
    { label: 'Languages', items: 'Go (Golang) · C++ · Python · JavaScript / TypeScript · SQL' },
    { label: 'Backend & Databases', items: 'Go Concurrency · MongoDB · RESTful API Design · Node.js' },
    { label: 'Frontend', items: 'React.js · HTML5 · CSS3 · Responsive Dashboard & UI Design' },
    {
      label: 'Systems & Architecture',
      items: 'Apache Kafka · Distributed Systems · ACID Transactions · Concurrency Control · Saga Pattern · Webhooks',
    },
    {
      label: 'Machine Learning & Data',
      items: 'Pandas · NumPy · Scikit-learn · Jupyter Notebook · Exploratory Data Analysis',
    },
    { label: 'Tools & Core Concepts', items: 'Git & GitHub · Vercel · Render · Postman · Linux/CLI · DSA · OOP · DBMS · OS' },
  ],
};

export function loadSavedProfile(): ProfileData {
  try {
    localStorage.removeItem('avefold_profile_data_v1');
    const raw = localStorage.getItem(STORAGE_KEY_PROFILE);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw) as Partial<ProfileData>;
    if (!parsed || typeof parsed !== 'object') return DEFAULT_PROFILE;

    const mergedSkills = DEFAULT_PROFILE.skills.map((fallback, idx) => {
      const candidate = Array.isArray(parsed.skills) ? parsed.skills[idx] : undefined;
      if (!candidate || typeof candidate !== 'object') return fallback;
      return {
        ...fallback,
        ...candidate,
        id: fallback.id,
        indexLabel: fallback.indexLabel,
        image: candidate.image || fallback.image,
      };
    }) as ProfileData['skills'];

    const mergedExperience =
      Array.isArray(parsed.experience) && parsed.experience.length > 0
        ? parsed.experience.map((item, idx) => ({
            id: item.id || `exp-${idx}`,
            period: String(item.period ?? ''),
            role: String(item.role ?? ''),
            company: String(item.company ?? ''),
            location: String(item.location ?? ''),
            summary: String(item.summary ?? ''),
            url: item.url ? String(item.url) : undefined,
          }))
        : DEFAULT_PROFILE.experience;

    return {
      ...DEFAULT_PROFILE,
      ...parsed,
      metrics: {
        ...DEFAULT_PROFILE.metrics,
        ...(parsed.metrics || {}),
      },
      education: {
        ...DEFAULT_PROFILE.education,
        ...(parsed.education || {}),
      },
      toolkit:
        Array.isArray(parsed.toolkit) && parsed.toolkit.length > 0
          ? parsed.toolkit
          : DEFAULT_PROFILE.toolkit,
      skills: mergedSkills,
      experience: mergedExperience,
      portraitUrl: parsed.portraitUrl || DEFAULT_PORTRAIT_URL,
      resumeUrl: parsed.resumeUrl ?? DEFAULT_RESUME_URL,
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'AB';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}
