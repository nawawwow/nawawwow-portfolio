export type Skill = {
  name: string;
  icon?: string; // react-icons identifier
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
      { name: 'C++', level: 'intermediate', yearsOfExperience: 2 },
      { name: 'Lua', level: 'intermediate', yearsOfExperience: 1 },
      { name: 'Python', level: 'advanced', yearsOfExperience: 3 },
      { name: 'JavaScript', level: 'advanced', yearsOfExperience: 4 },
      { name: 'TypeScript', level: 'intermediate', yearsOfExperience: 2 },
      { name: 'React Js', level: 'advanced', yearsOfExperience: 3 },
      { name: 'React Native', level: 'intermediate', yearsOfExperience: 1 },
      { name: 'Node Js', level: 'intermediate', yearsOfExperience: 2 },
      { name: 'hapi.js', level: 'intermediate', yearsOfExperience: 1 },
      { name: 'Express.js', level: 'intermediate', yearsOfExperience: 2 },
      { name: 'Electron.js', level: 'beginner', yearsOfExperience: 1 },
      { name: 'REST APIs', level: 'advanced', yearsOfExperience: 3 },
      { name: 'SQL', level: 'intermediate', yearsOfExperience: 2 },
      { name: 'MySQL', level: 'intermediate', yearsOfExperience: 2 },
      { name: 'PHP', level: 'beginner', yearsOfExperience: 1 },
      { name: 'MVC', level: 'intermediate', yearsOfExperience: 2 },
      { name: 'HTML', level: 'expert', yearsOfExperience: 5 },
      { name: 'CSS', level: 'expert', yearsOfExperience: 5 },
      { name: 'Tailwind CSS', level: 'advanced', yearsOfExperience: 3 },
      { name: 'Google Cloud Platform', level: 'advanced', yearsOfExperience: 2 },
      { name: 'Google Cloud Run', level: 'intermediate', yearsOfExperience: 1 },
      { name: 'Google Workspace', level: 'expert', yearsOfExperience: 5 },
      { name: 'Microsoft Azure', level: 'beginner', yearsOfExperience: 1 },
      { name: 'Git', level: 'advanced', yearsOfExperience: 4 },
      { name: 'GitHub', level: 'advanced', yearsOfExperience: 4 },
      { name: 'Linux', level: 'intermediate', yearsOfExperience: 2 },
      { name: 'VS Code', level: 'expert', yearsOfExperience: 5 },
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
      { name: 'Community Management', level: 'expert', yearsOfExperience: 3 },
      { name: 'Institutional Relations', level: 'advanced', yearsOfExperience: 2 },
      { name: 'Event Planning', level: 'advanced', yearsOfExperience: 3 },
      { name: 'Event Management', level: 'advanced', yearsOfExperience: 3 },
      { name: 'Operational Risk Management', level: 'intermediate', yearsOfExperience: 2 },
      { name: 'Operational Frameworks', level: 'intermediate', yearsOfExperience: 2 },
      { name: 'Strategic Partnerships', level: 'advanced', yearsOfExperience: 2 },
      { name: 'Strategic Planning', level: 'advanced', yearsOfExperience: 2 },
      { name: 'Risk Management', level: 'intermediate', yearsOfExperience: 2 },
      { name: 'Agile Methodologies', level: 'intermediate', yearsOfExperience: 2 },
      { name: 'User-centered Design', level: 'intermediate', yearsOfExperience: 1 },
      { name: 'Event-driven Architecture', level: 'intermediate', yearsOfExperience: 1 },
      { name: 'DevOps Foundations', level: 'beginner', yearsOfExperience: 1 },
    ],
  },
  {
    id: 'interpersonal',
    name: { en: 'Interpersonal Skills', id: 'Interpersonal Skills' },
    description: {
      en: 'Soft skills developed through leadership, community work, and team collaboration.',
      id: 'Soft skills yang dikembangkan melalui kepemimpinan, kerja komunitas, dan kolaborasi tim.',
    },
    skills: [
      { name: 'Leadership', level: 'expert', yearsOfExperience: 4 },
      { name: 'Public Speaking', level: 'advanced', yearsOfExperience: 3 },
      { name: 'Communication', level: 'expert', yearsOfExperience: 5 },
      { name: 'Teamwork', level: 'expert', yearsOfExperience: 5 },
      { name: 'Problem Solving', level: 'expert', yearsOfExperience: 5 },
      { name: 'Time Management', level: 'expert', yearsOfExperience: 5 },
      { name: 'Critical Thinking', level: 'advanced', yearsOfExperience: 4 },
      { name: 'Adaptability', level: 'expert', yearsOfExperience: 5 },
      { name: 'Growth Mindset', level: 'expert', yearsOfExperience: 4 },
      { name: 'Project Management', level: 'advanced', yearsOfExperience: 3 },
    ],
  },
];

export const allSkills = skillCategories.flatMap((c) => c.skills);
