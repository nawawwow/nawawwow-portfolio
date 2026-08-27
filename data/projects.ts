export type Project = {
  id: string;
  slug: string;
  title: string;
  shortDescription: { en: string; id: string };
  longDescription: { en: string; id: string };
  image?: string;
  technologies: string[];
  category: 'web' | 'cloud' | 'sim' | 'tool' | 'game';
  featured: boolean;
  githubUrl?: string;
  liveUrl?: string;
  highlights: { en: string[]; id: string[] };
  date: string;
};

export const projects: Project[] = [
  {
    id: 'feedpicker',
    slug: 'feedpicker',
    title: 'FeedPicker',
    shortDescription: {
      en: 'AI-integrated feedback tool for SMEs — built as Bangkit Academy 2023 capstone.',
      id: 'AI-integrated feedback tool untuk UMKM — capstone Bangkit Academy 2023.',
    },
    longDescription: {
      en: `FeedPicker is a capstone project from Bangkit Academy 2023, built by a 6-member cross-disciplinary team (Machine Learning, Mobile Android, Cloud Computing). It uses AI to analyze customer feedback and provide actionable business insights for Indonesian SMEs (UMKM). The backend is deployed on Google Cloud Platform using Cloud Run, Cloud Storage, and Cloud Build for scalable deployment.`,
      id: `FeedPicker adalah capstone project dari Bangkit Academy 2023, dibangun oleh tim lintas-disiplin 6 anggota (Machine Learning, Mobile Android, Cloud Computing). Menggunakan AI untuk menganalisis feedback pelanggan dan memberikan insight bisnis yang dapat ditindaklanjuti untuk UMKM Indonesia. Backend dideploy di Google Cloud Platform dengan Cloud Run, Cloud Storage, dan Cloud Build untuk deployment yang scalable.`,
    },
    technologies: ['Python', 'GCP', 'Cloud Run', 'Machine Learning', 'Node.js', 'Mobile'],
    category: 'cloud',
    featured: true,
    highlights: {
      en: [
        'Capstone Team Lead for 6-member cross-disciplinary team',
        'AI-powered feedback analysis for Indonesian SMEs',
        'Deployed on Google Cloud Platform with Cloud Run, Storage, and Build',
        'Graduated as Top Graduate (Distinction) of the cohort',
      ],
      id: [
        'Capstone Team Lead untuk tim lintas-disiplin 6 anggota',
        'Analisis feedback berbasis AI untuk UMKM Indonesia',
        'Dideploy di Google Cloud Platform dengan Cloud Run, Storage, dan Build',
        'Lulus sebagai Top Graduate (Distinction) dari cohort',
      ],
    },
    date: '2024-01-01',
  },
  {
    id: 'wibu-ittp-minecraft',
    slug: 'wibu-ittp-minecraft',
    title: 'Wibu ITTP Minecraft Server',
    shortDescription: {
      en: 'A self-hosted Minecraft community server for Komunitas Wibu ITTP — 68 players, 5-8 online daily.',
      id: 'Minecraft server komunitas untuk Komunitas Wibu ITTP — 68 pemain, 5-8 online harian.',
    },
    longDescription: {
      en: `Built and maintained a Minecraft community server for the ITTP Wibu Community. Initially deployed on Microsoft Azure, then migrated to Google Cloud Platform for better performance and cost efficiency. Managed server-side scripting, plugin configuration, and Linux VPS maintenance.`,
      id: `Membangun dan mengelola Minecraft server komunitas untuk Komunitas Wibu ITTP. Awalnya dideploy di Microsoft Azure, kemudian dimigrasi ke Google Cloud Platform untuk performa dan efisiensi biaya yang lebih baik. Mengelola server-side scripting, konfigurasi plugin, dan maintenance VPS Linux.`,
    },
    technologies: ['Minecraft', 'GCP', 'Microsoft Azure', 'Linux', 'VPS'],
    category: 'game',
    featured: true,
    liveUrl: 'https://mc.wibu-ittp.or.id',
    highlights: {
      en: [
        '68 total players joined the server',
        '5-8 players online daily on average',
        'Migrated from Microsoft Azure to Google Cloud Platform',
        'Maintained 24/7 availability with plugin management',
      ],
      id: [
        'Total 68 pemain bergabung ke server',
        'Rata-rata 5-8 pemain online harian',
        'Migrasi dari Microsoft Azure ke Google Cloud Platform',
        'Maintenance ketersediaan 24/7 dengan plugin management',
      ],
    },
    date: '2024-06-01',
  },
  {
    id: 'curriculum-vitae',
    slug: 'curriculum-vitae',
    title: 'Personal Curriculum Vitae',
    shortDescription: {
      en: 'A printable A4 curriculum vitae in HTML + Tailwind CSS with print-optimized styling.',
      id: 'Curriculum vitae A4 print-ready dalam HTML + Tailwind CSS dengan styling yang dioptimasi untuk print.',
    },
    longDescription: {
      en: `A comprehensive, multi-page A4 CV built with semantic HTML and Tailwind CSS. Features a photo header, bilingual content, categorized skills, detailed experience entries, and full certifications list. Print-friendly with @media print rules and a one-click print button.`,
      id: `CV komprehensif multi-halaman A4 yang dibangun dengan semantic HTML dan Tailwind CSS. Dilengkapi header dengan foto, konten bilingual, skill terkategori, detail experience, dan daftar sertifikasi lengkap. Print-friendly dengan @media print rules dan tombol print satu klik.`,
    },
    technologies: ['HTML', 'Tailwind CSS', 'Responsive', 'Print CSS'],
    category: 'web',
    featured: false,
    githubUrl: 'https://github.com/nawawwow/nawawwow-resume',
    highlights: {
      en: [
        'Multi-page A4 print-ready design',
        'Bilingual content (Indonesian + English)',
        'Categorized skills with 51 entries',
        'Print-optimized with @media print rules',
      ],
      id: [
        'Desain multi-halaman A4 print-ready',
        'Konten bilingual (Indonesia + English)',
        'Skills terkategori dengan 51 entri',
        'Dioptimasi untuk print dengan @media print rules',
      ],
    },
    date: '2026-07-01',
  },
  {
    id: 'komunitas-wibu-tup-platform',
    slug: 'komunitas-wibu-tup-platform',
    title: 'Komunitas Wibu TUP Website',
    shortDescription: {
      en: 'Community platform for Komunitas Wibu Telkom University Purwokerto (211 members).',
      id: 'Platform komunitas untuk Komunitas Wibu Telkom University Purwokerto (211 anggota).',
    },
    longDescription: {
      en: `Community website and information hub for Komunitas Wibu TUP. Includes event listings, member registration, gallery, and community announcements.`,
      id: `Website komunitas dan pusat informasi untuk Komunitas Wibu TUP. Termasuk daftar event, registrasi anggota, galeri, dan pengumuman komunitas.`,
    },
    technologies: ['React', 'Tailwind CSS', 'Node.js'],
    category: 'web',
    featured: false,
    liveUrl: 'https://wibu-ittp.or.id',
    highlights: {
      en: [
        '211 community members',
        'Event listings and gallery',
        'Member registration system',
        'Community announcements',
      ],
      id: [
        '211 anggota komunitas',
        'Daftar event dan galeri',
        'Sistem registrasi anggota',
        'Pengumuman komunitas',
      ],
    },
    date: '2024-09-01',
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
