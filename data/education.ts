export type Education = {
  id: string;
  degree: { en: string; id: string };
  school: { en: string; id: string };
  schoolShort: string;
  location: string;
  startDate: string;
  endDate: string;
  gpa?: string;
  honors?: string;
  description?: { en: string; id: string };
  activities?: string[];
};

export const educations: Education[] = [
  {
    id: 'telkom-university',
    degree: { en: 'Bachelor of Computer Science (S.Kom)', id: 'Sarjana Ilmu Komputer (S.Kom)' },
    school: {
      en: 'Telkom University (Institut Teknologi Telkom Purwokerto)',
      id: 'Telkom University (Institut Teknologi Telkom Purwokerto)',
    },
    schoolShort: 'Telkom University',
    location: 'Purwokerto, Indonesia',
    startDate: '2020-08-01',
    endDate: '2024-07-01',
    gpa: '3.72 / 4.00',
    honors: 'Cumlaude',
    description: {
      en: 'Major in Software Engineering. Graduated with Cumlaude honors. Gained deep theoretical and practical exposure to modern software engineering methodologies, web architectures, and system design.',
      id: 'Jurusan Software Engineering. Lulus dengan predikat Cumlaude. Mendapatkan exposure mendalam terhadap metodologi software engineering modern, arsitektur web, dan system design.',
    },
    activities: [
      'Himpunan Mahasiswa Software Engineering (HMSE) — Ketua Himpunan 2022/2023',
      'Komunitas Wibu Telkom University Purwokerto — Founder',
      'DPM SE ITTP — Head of Legislative Body 2023/2024',
    ],
  },
  {
    id: 'ponpes-al-bukhori',
    degree: { en: 'Islamic Boarding School', id: 'Pesantren (Islamic Boarding School)' },
    school: {
      en: 'Pondok Pesantren Al Bukhori Brebes',
      id: 'Pondok Pesantren Al Bukhori Brebes',
    },
    schoolShort: 'Ponpes Al Bukhori',
    location: 'Brebes, Indonesia',
    startDate: '2018-07-01',
    endDate: '2020-07-01',
    description: {
      en: 'Studied Islamic disciplines including Aqidah (creed), Fiqh (jurisprudence), Akhlaq (ethics), and Arabic. Developed discipline, leadership, and time management in a boarding school environment.',
      id: 'Mempelajari disiplin ilmu Islam: Aqidah (creed), Fiqh (jurisprudence), Akhlaq (ethics), dan Bahasa Arab. Mengembangkan disiplin, kepemimpinan, dan time management di lingkungan asrama.',
    },
  },
  {
    id: 'smk-telkom-purwokerto',
    degree: {
      en: 'Software Engineering (Vocational High School)',
      id: 'Software Engineering (SMK)',
    },
    school: { en: 'SMK Telkom Purwokerto', id: 'SMK Telkom Purwokerto' },
    schoolShort: 'SMK Telkom',
    location: 'Purwokerto, Indonesia',
    startDate: '2015-07-01',
    endDate: '2018-06-01',
    description: {
      en: 'Vocational high school majoring in Software Engineering. Active in organizations including Pramuka as Dewan Ambalan (leadership board), PMI, and Patroli Keamanan Sekolah (PKS).',
      id: 'Sekolah menengah kejuruan dengan jurusan Software Engineering. Aktif di organisasi termasuk Pramuka sebagai Dewan Ambalan, PMI, dan Patroli Keamanan Sekolah (PKS).',
    },
    activities: [
      'Pramuka — Dewan Ambalan (leadership board)',
      'Palang Merah Indonesia (PMI)',
      'Patroli Keamanan Sekolah (PKS)',
    ],
  },
];
