import type { LocalizedText } from '@/lib/i18n';

export type Skill = {
  name: string;
  icon?: string;
  level: 'expert' | 'advanced' | 'intermediate' | 'beginner';
  yearsOfExperience?: number;
};

export type SkillCategory = {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  skills: Skill[];
};

export type CuratedStackGroup = {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  items: string[];
};

export const curatedStackGroups: CuratedStackGroup[] = [
  {
    id: 'frontend',
    title: { en: 'Frontend & Product UI', id: 'Frontend & Product UI' },
    subtitle: {
      en: 'Accessible, responsive web products & high-FPS interfaces',
      id: 'Produk web responsif & antarmuka berkecepatan tinggi',
    },
    items: [
      'React.js',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'Tailwind CSS',
      'Zustand',
      'Zod',
      'HTML & CSS',
    ],
  },
  {
    id: 'backend',
    title: { en: 'Backend, Data & AI', id: 'Backend, Data & AI' },
    subtitle: {
      en: 'Low-latency bridges, SQL/PostgreSQL & structured AI APIs',
      id: 'Bridge latensi rendah, SQL/PostgreSQL & API AI terstruktur',
    },
    items: [
      'Node.js',
      'Hapi.js',
      'REST APIs',
      'WebSocket',
      'PostgreSQL',
      'Drizzle ORM',
      'SQLite',
      'Gemini API',
    ],
  },
  {
    id: 'desktop-native',
    title: { en: 'Desktop, Native & Simulation', id: 'Desktop, Native & Simulasi' },
    subtitle: {
      en: 'Operator consoles & native SDK integration',
      id: 'Konsol operator & integrasi SDK native',
    },
    items: ['Electron.js', 'Electron IPC', 'C++', 'X-Plane 12 SDK', 'VBS4', 'Leaflet', 'Python'],
  },
  {
    id: 'cloud-workflow',
    title: { en: 'Cloud, Testing & Delivery', id: 'Cloud, Testing & Delivery' },
    subtitle: {
      en: 'Deployments, automated QA & collaborative engineering',
      id: 'Deployment, QA otomatis & pengiriman kolaboratif',
    },
    items: [
      'Google Cloud Platform',
      'Cloud Run',
      'Vercel',
      'Vitest',
      'Playwright',
      'Linux',
      'Git & GitHub',
      'Agile Delivery',
    ],
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: 'tools-technologies',
    name: { en: 'Tools & Technologies', id: 'Tools & Technologies' },
    description: {
      en: 'Programming languages, frameworks, and tools I work with daily.',
      id: 'Bahasa pemrograman, framework, dan tools yang saya gunakan sehari-hari.',
    },
    skills: [
      { name: 'JavaScript', level: 'advanced', yearsOfExperience: 4 },
      { name: 'TypeScript', level: 'advanced', yearsOfExperience: 2 },
      { name: 'C++', level: 'advanced', yearsOfExperience: 2 },
      { name: 'Python', level: 'advanced', yearsOfExperience: 3 },
      { name: 'React.js', level: 'advanced', yearsOfExperience: 4 },
      { name: 'Next.js', level: 'advanced', yearsOfExperience: 2 },
      { name: 'Node.js', level: 'advanced', yearsOfExperience: 3 },
      { name: 'Electron.js', level: 'advanced', yearsOfExperience: 2 },
      { name: 'Hapi.js', level: 'intermediate', yearsOfExperience: 2 },
      { name: 'REST APIs', level: 'advanced', yearsOfExperience: 3 },
      { name: 'WebSocket', level: 'advanced', yearsOfExperience: 2 },
      { name: 'Tailwind CSS', level: 'advanced', yearsOfExperience: 3 },
      { name: 'Zustand', level: 'intermediate', yearsOfExperience: 1 },
      { name: 'Zod', level: 'intermediate', yearsOfExperience: 1 },
      { name: 'Gemini API', level: 'intermediate', yearsOfExperience: 1 },
      { name: 'Vitest', level: 'intermediate', yearsOfExperience: 1 },
      { name: 'Playwright', level: 'intermediate', yearsOfExperience: 1 },
      { name: 'HTML', level: 'expert', yearsOfExperience: 5 },
      { name: 'CSS', level: 'expert', yearsOfExperience: 5 },
      { name: 'Google Cloud Platform', level: 'advanced', yearsOfExperience: 2 },
      { name: 'Google Cloud Run', level: 'intermediate', yearsOfExperience: 2 },
      { name: 'Microsoft Azure', level: 'intermediate', yearsOfExperience: 1 },
      { name: 'SQL', level: 'intermediate', yearsOfExperience: 2 },
      { name: 'PostgreSQL', level: 'intermediate', yearsOfExperience: 1 },
      { name: 'Drizzle ORM', level: 'intermediate', yearsOfExperience: 1 },
      { name: 'MySQL', level: 'intermediate', yearsOfExperience: 2 },
      { name: 'SQLite', level: 'intermediate', yearsOfExperience: 2 },
      { name: 'VBS4', level: 'intermediate', yearsOfExperience: 2 },
      { name: 'Linux', level: 'intermediate', yearsOfExperience: 2 },
      { name: 'Shell Scripting', level: 'intermediate', yearsOfExperience: 2 },
      { name: 'Git', level: 'advanced', yearsOfExperience: 4 },
      { name: 'GitHub', level: 'advanced', yearsOfExperience: 4 },
    ],
  },
  {
    id: 'industry-knowledge',
    name: { en: 'Industry Knowledge', id: 'Industry Knowledge' },
    description: {
      en: 'Domain expertise and professional methodologies I have applied.',
      id: 'Keahlian domain dan metodologi profesional yang pernah saya terapkan.',
    },
    skills: [
      { name: 'Agile Methodologies', level: 'advanced', yearsOfExperience: 3 },
      { name: 'DevOps Foundations', level: 'intermediate', yearsOfExperience: 2 },
      { name: 'System Integration', level: 'advanced', yearsOfExperience: 2 },
      { name: 'Software Testing', level: 'intermediate', yearsOfExperience: 2 },
      { name: 'User-centered Design', level: 'intermediate', yearsOfExperience: 2 },
      { name: 'Strategic Planning', level: 'advanced', yearsOfExperience: 2 },
      { name: 'Strategic Partnerships', level: 'advanced', yearsOfExperience: 2 },
      { name: 'Risk Management', level: 'intermediate', yearsOfExperience: 2 },
      { name: 'Operational Frameworks', level: 'intermediate', yearsOfExperience: 2 },
      { name: 'Community Management', level: 'expert', yearsOfExperience: 3 },
      { name: 'Event Management', level: 'advanced', yearsOfExperience: 3 },
      { name: 'Institutional Relations', level: 'advanced', yearsOfExperience: 2 },
    ],
  },
  {
    id: 'interpersonal',
    name: { en: 'Soft Skills & Interpersonal', id: 'Soft Skills & Interpersonal' },
    description: {
      en: 'Soft skills developed through leadership, community work, and team collaboration.',
      id: 'Soft skills yang dikembangkan melalui kepemimpinan, kerja komunitas, dan kolaborasi tim.',
    },
    skills: [
      { name: 'Problem Solving', level: 'expert', yearsOfExperience: 5 },
      { name: 'Critical Thinking', level: 'advanced', yearsOfExperience: 4 },
      { name: 'Take Ownership', level: 'expert', yearsOfExperience: 4 },
      { name: 'Attention to Detail', level: 'advanced', yearsOfExperience: 4 },
      { name: 'Communication', level: 'expert', yearsOfExperience: 5 },
      { name: 'Teamwork', level: 'expert', yearsOfExperience: 5 },
      { name: 'Leadership', level: 'expert', yearsOfExperience: 4 },
      { name: 'Project Management', level: 'advanced', yearsOfExperience: 3 },
      { name: 'Adaptability', level: 'expert', yearsOfExperience: 5 },
      { name: 'Time Management', level: 'expert', yearsOfExperience: 5 },
      { name: 'Growth Mindset', level: 'expert', yearsOfExperience: 4 },
      { name: 'Willingness to Learn', level: 'expert', yearsOfExperience: 5 },
      { name: 'Public Speaking', level: 'advanced', yearsOfExperience: 3 },
    ],
  },
];

export const allSkills = skillCategories.flatMap((c) => c.skills);
