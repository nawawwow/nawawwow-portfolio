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
    id: 'sar-mission-console',
    slug: 'sar-mission-console',
    title: 'Distributed Aviation SAR Mission Console',
    shortDescription: {
      en: 'Multi-rig LAN mission dispatcher linking an Instructor PC to trainee simulator stations for real-time SAR scenarios.',
      id: 'Dispatcher misi LAN multi-rig yang menghubungkan Instructor PC ke stasiun simulator trainee untuk skenario SAR real-time.',
    },
    longDescription: {
      en: `Built as a solo full-stack internal R&D project at PT. Falah Inovasi Teknologi. Links an Instructor PC to multiple trainee simulator rigs over LAN for real-time Search & Rescue (SAR) scenario deployment, live Leaflet moving-map tracking, and cockpit intervention. Combines an Electron + React + TypeScript + SQLite console with a native C++ Win32 Station Agent and custom X-Plane 12 SAR plugin communicating via REST API and UDP.`,
      id: `Dibangun secara mandiri sebagai proyek R&D internal full-stack di PT. Falah Inovasi Teknologi. Menghubungkan Instructor PC ke beberapa stasiun simulator trainee melalui LAN untuk deployment skenario Search & Rescue (SAR) real-time, pelacakan peta interaktif Leaflet, dan intervensi kokpit. Memadukan konsol Electron + React + TypeScript + SQLite dengan C++ Win32 Station Agent native dan plugin SAR X-Plane 12 kustom melalui REST API dan UDP.`,
    },
    technologies: [
      'Electron.js',
      'React.js',
      'TypeScript',
      'SQLite',
      'Leaflet',
      'C++',
      'X-Plane 12 SDK',
      'REST APIs',
    ],
    category: 'sim',
    featured: true,
    highlights: {
      en: [
        'Multi-rig LAN mission dispatcher with live Leaflet tracking and cockpit intervention',
        'Native C++ Win32 Station Agent and X-Plane 12 SAR plugin exchanging JSON over REST API and UDP',
        'Eliminated manual per-station setup during engineering demos and R&D iterations',
        'Solo end-to-end architecture from low-level C++ simulator streams to desktop UI',
      ],
      id: [
        'Dispatcher misi LAN multi-rig dengan pelacakan Leaflet langsung dan intervensi kokpit',
        'C++ Win32 Station Agent native dan plugin SAR X-Plane 12 yang bertukar JSON melalui REST API dan UDP',
        'Menghilangkan konfigurasi manual per stasiun saat demo klien dan iterasi R&D',
        'Arsitektur solo end-to-end dari stream simulator C++ tingkat rendah hingga antarmuka desktop',
      ],
    },
    date: '2025-01-01',
  },
  {
    id: 'aksaracv',
    slug: 'aksaracv',
    title: 'AksaraCV — Indonesian ATS CV Builder',
    shortDescription: {
      en: 'Watermark-free A4 ATS CV builder for Indonesian job seekers with deterministic 0–100 scoring and PDF/DOCX export.',
      id: 'Pembuat CV ATS A4 bebas watermark untuk pencari kerja Indonesia dengan skor ATS 0–100 deterministik dan ekspor PDF/DOCX.',
    },
    longDescription: {
      en: `AksaraCV eliminates download paywalls for Indonesian job seekers by offering a watermark-free A4 CV builder with real-time Harvard and ATS print preview plus instant PDF and DOCX export. Built with Next.js, React, TypeScript, and Tailwind CSS, featuring a deterministic 0–100 ATS scorer, keyword gap matcher, and an Indonesian AI co-writer backed by strict schema validation (Zustand, Zod) and mobile-first split-pane editing.`,
      id: `AksaraCV menghilangkan paywall unduhan bagi pencari kerja Indonesia melalui pembuat CV A4 bebas watermark dengan pratinjau cetak Harvard/ATS real-time serta ekspor PDF dan DOCX instan. Dibangun dengan Next.js, React, TypeScript, dan Tailwind CSS, dilengkapi penilai ATS 0–100 deterministik, pencocok kesenjangan kata kunci, dan co-writer AI berbahasa Indonesia dengan validasi skema ketat (Zustand, Zod) serta editor split-pane mobile-first.`,
    },
    technologies: ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS', 'Zustand', 'Zod'],
    category: 'web',
    featured: true,
    highlights: {
      en: [
        'Watermark-free A4 CV builder with real-time Harvard/ATS print preview and instant PDF/DOCX export',
        'Deterministic 0–100 ATS scorer and job description keyword gap matcher',
        'Indonesian AI co-writer backed by strict Zustand + Zod schema validation',
        'Mobile-first split-pane editing experience with zero download paywalls',
      ],
      id: [
        'Pembuat CV A4 bebas watermark dengan pratinjau cetak Harvard/ATS real-time dan ekspor PDF/DOCX instan',
        'Skor ATS 0–100 deterministik serta pencocok kesenjangan kata kunci lowongan',
        'Co-writer AI berbahasa Indonesia dengan validasi skema ketat menggunakan Zustand dan Zod',
        'Pengalaman pengeditan split-pane mobile-first tanpa paywall unduhan',
      ],
    },
    date: '2025-01-01',
  },
  {
    id: 'feedpicker',
    slug: 'feedpicker',
    title: 'FeedPicker — AI Customer Feedback Analytics',
    shortDescription: {
      en: 'AI-integrated customer sentiment analytics and text summarization platform for Indonesian SMEs — Bangkit Academy Distinction Capstone.',
      id: 'Platform analitik sentimen dan ringkasan umpan balik pelanggan berbasis AI untuk UMKM Indonesia — Capstone Distinction Bangkit Academy.',
    },
    longDescription: {
      en: `FeedPicker is a capstone project from Bangkit Academy 2023 built by a 6-member cross-functional team (Machine Learning, Mobile Android, Cloud Computing). It enables Indonesian SMEs to analyze and summarize customer sentiment automatically via secure RESTful APIs (Node.js, Hapi.js, SQL) and LSTM machine learning inference deployed on Google Cloud Platform (Cloud Run, App Engine, Compute Engine, Cloud Storage, Cloud Build CI/CD).`,
      id: `FeedPicker adalah proyek capstone Bangkit Academy 2023 yang dibangun oleh tim lintas fungsi 6 anggota (Machine Learning, Mobile Android, Cloud Computing). Memungkinkan UMKM Indonesia menganalisis dan meringkas sentimen pelanggan secara otomatis melalui RESTful API aman (Node.js, Hapi.js, SQL) dan inferensi LSTM di Google Cloud Platform (Cloud Run, App Engine, Compute Engine, Cloud Storage, Cloud Build CI/CD).`,
    },
    technologies: ['Node.js', 'Hapi.js', 'SQL', 'GCP', 'Cloud Run', 'Python', 'Machine Learning'],
    category: 'cloud',
    featured: true,
    highlights: {
      en: [
        'Capstone Team Lead for a 6-member cross-functional team (ML, Android, Cloud)',
        'Secure RESTful APIs (Node.js, Hapi.js, SQL) integrated with LSTM ML inference',
        'Automated containerized deployment on GCP (Cloud Run, App Engine, Compute Engine, Cloud Storage, Cloud Build CI/CD)',
        'Earned top-tier Distinction Graduate (Top Graduate) recognition at Bangkit Academy',
      ],
      id: [
        'Capstone Team Lead untuk tim lintas fungsi 6 anggota (ML, Android, Cloud)',
        'RESTful API aman (Node.js, Hapi.js, SQL) terintegrasi dengan inferensi LSTM ML',
        'Deployment kontainer otomatis di GCP (Cloud Run, App Engine, Compute Engine, Cloud Storage, Cloud Build CI/CD)',
        'Meraih predikat tertinggi Distinction Graduate (Top Graduate) di Bangkit Academy',
      ],
    },
    date: '2024-01-01',
  },
  {
    id: 'curriculum-vitae',
    slug: 'curriculum-vitae',
    title: 'Dual-Template ATS Resume Platform',
    shortDescription: {
      en: 'Type-safe React 19 + Vite + Tailwind v4 resume platform with Modern & Pure Harvard A4 templates and an OpenXML ATS DOCX generator.',
      id: 'Platform CV React 19 + Vite + Tailwind v4 bertipe ketat dengan dual template A4 (Modern & Pure Harvard) dan generator OpenXML ATS DOCX.',
    },
    longDescription: {
      en: `A Single Source of Truth (resume.json) resume engineering platform built with React 19, TypeScript, Vite, and Tailwind CSS v4. Renders both a Modern Visual CV and a monochrome Pure Harvard ATS CV at exact 2-page A4 print fidelity, synchronized with a zero-dependency Node.js OpenXML generator for ATS-compliant Microsoft Word (.docx) exports.`,
      id: `Platform rekayasa CV berbasis Single Source of Truth (resume.json) dengan React 19, TypeScript, Vite, dan Tailwind CSS v4. Merender CV Modern Visual sekaligus CV Pure Harvard ATS monokrom dengan presisi cetak 2 halaman A4, tersinkronisasi dengan generator OpenXML Node.js tanpa dependency eksternal untuk ekspor Microsoft Word (.docx) ramah ATS.`,
    },
    technologies: ['React.js', 'TypeScript', 'Vite', 'Tailwind CSS', 'Node.js'],
    category: 'tool',
    featured: false,
    githubUrl: 'https://github.com/nawawwow/nawawwow-resume',
    highlights: {
      en: [
        'Single Source of Truth JSON schema powering Modern CV, Pure Harvard ATS CV, and DOCX exports',
        'Exact 2-page A4 print fidelity with @media print and named @page harvard CSS rules',
        'Zero-dependency OpenXML script generating clean ATS-scannable .docx documents',
        'Strict TypeScript, ESLint flat config, and Prettier validation pipeline',
      ],
      id: [
        'Skema JSON Single Source of Truth yang menggerakkan CV Modern, Pure Harvard ATS, dan ekspor DOCX',
        'Presisi cetak 2 halaman A4 menggunakan aturan @media print dan @page harvard',
        'Skrip OpenXML tanpa dependency eksternal untuk menghasilkan dokumen .docx ramah ATS',
        'Pipeline validasi ketat dengan TypeScript, ESLint flat config, dan Prettier',
      ],
    },
    date: '2026-11-24',
  },
  {
    id: 'wibu-ittp-minecraft',
    slug: 'wibu-ittp-minecraft',
    title: 'Wibu ITTP Minecraft Server',
    shortDescription: {
      en: 'Self-hosted Linux VPS Minecraft community server migrated from Microsoft Azure to GCP — 68 players, 5–8 daily active users.',
      id: 'Server Minecraft komunitas di VPS Linux yang dimigrasi dari Microsoft Azure ke GCP — 68 pemain, 5–8 pengguna aktif harian.',
    },
    longDescription: {
      en: `Architected and maintained a Linux VPS Minecraft community server for Wibu Community of Telkom University Purwokerto. Initially deployed on Microsoft Azure and migrated to Google Cloud Platform for stronger uptime and cost efficiency, supporting 68 registered players and 5–8 daily active users.`,
      id: `Merancang dan mengelola server komunitas Minecraft berbasis VPS Linux untuk Komunitas Wibu Telkom University Purwokerto. Awalnya dideploy di Microsoft Azure lalu dimigrasi ke Google Cloud Platform untuk performa dan efisiensi biaya lebih baik, melayani 68 pemain terdaftar dan 5–8 pengguna aktif harian.`,
    },
    technologies: ['Linux', 'GCP', 'Microsoft Azure', 'Shell Scripting', 'VPS'],
    category: 'game',
    featured: false,
    liveUrl: 'https://mc.wibu-ittp.or.id',
    highlights: {
      en: [
        '68 registered players with 5–8 daily active users on average',
        'Migrated Linux VPS infrastructure from Microsoft Azure to Google Cloud Platform',
        'Managed server-side scripting, plugin ecosystem, and security hardening',
      ],
      id: [
        '68 pemain terdaftar dengan rata-rata 5–8 pengguna aktif harian',
        'Migrasi infrastruktur VPS Linux dari Microsoft Azure ke Google Cloud Platform',
        'Mengelola scripting sisi server, ekosistem plugin, dan pengamanan sistem',
      ],
    },
    date: '2024-06-01',
  },
  {
    id: 'komunitas-wibu-tup-platform',
    slug: 'komunitas-wibu-tup-platform',
    title: 'Komunitas Wibu TUP Website',
    shortDescription: {
      en: 'Community platform and information hub for Wibu Community of Telkom University Purwokerto (211 registered members).',
      id: 'Platform komunitas dan pusat informasi untuk Komunitas Wibu Telkom University Purwokerto (211 anggota terdaftar).',
    },
    longDescription: {
      en: `Community website and information hub for Wibu Community of Telkom University Purwokerto, featuring event listings, member registration, gallery, and community announcements for 211 registered members.`,
      id: `Website komunitas dan pusat informasi untuk Komunitas Wibu Telkom University Purwokerto yang mencakup daftar kegiatan, registrasi anggota, galeri, dan pengumuman komunitas untuk 211 anggota terdaftar.`,
    },
    technologies: ['React.js', 'Tailwind CSS', 'Node.js'],
    category: 'web',
    featured: false,
    liveUrl: 'https://wibu-ittp.or.id',
    highlights: {
      en: [
        '211 official registered community members',
        'Event listings, member registration, and community gallery',
        'Centralized announcements and partnership showcase',
      ],
      id: [
        '211 anggota komunitas terdaftar resmi',
        'Daftar kegiatan, registrasi anggota, dan galeri komunitas',
        'Pusat pengumuman dan informasi kemitraan',
      ],
    },
    date: '2024-09-01',
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
