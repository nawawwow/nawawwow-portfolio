export type Skill = {
  name: string;
  icon?: string;
  level: 'expert' | 'advanced' | 'intermediate' | 'beginner';
  yearsOfExperience?: number;
};

export type SkillCategory = {
  id: string;
  name: { en: string; id: string };
  description: { en: string; id: string };
  skills: Skill[];
};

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
      { name: 'HTML', level: 'expert', yearsOfExperience: 5 },
      { name: 'CSS', level: 'expert', yearsOfExperience: 5 },
      { name: 'Google Cloud Platform', level: 'advanced', yearsOfExperience: 2 },
      { name: 'Google Cloud Run', level: 'intermediate', yearsOfExperience: 2 },
      { name: 'Microsoft Azure', level: 'intermediate', yearsOfExperience: 1 },
      { name: 'SQL', level: 'intermediate', yearsOfExperience: 2 },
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
