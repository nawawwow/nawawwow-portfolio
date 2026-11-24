import type { LocalizedText } from '@/lib/i18n';

export type ProjectVisualType =
  'aksaracv' | 'sar-console' | 'feedpicker' | 'resume-platform' | 'minecraft' | 'community';

export type ProjectMetric = {
  value: string;
  label: LocalizedText;
};

export type ProjectCaseStudy = {
  challenge: LocalizedText;
  architecture: LocalizedText;
  outcome: LocalizedText;
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  visualType: ProjectVisualType;
  role: LocalizedText;
  context: LocalizedText;
  shortDescription: LocalizedText;
  longDescription: LocalizedText;
  image?: string;
  technologies: string[];
  category: 'web' | 'cloud' | 'sim' | 'tool' | 'game';
  featured: boolean;
  githubUrl?: string;
  liveUrl?: string;
  metrics: ProjectMetric[];
  caseStudy?: ProjectCaseStudy;
  highlights: { en: string[]; id: string[] };
  date: string;
};

export const projects: Project[] = [
  {
    id: 'aksaracv',
    slug: 'aksaracv',
    title: 'AksaraCV — Indonesian ATS CV Builder',
    visualType: 'aksaracv',
    role: { en: 'Creator & Full-Stack Engineer', id: 'Kreator & Full-Stack Engineer' },
    context: {
      en: 'Personal SaaS Product · 2025 – Present',
      id: 'Produk SaaS Personal · 2025 – Sekarang',
    },
    shortDescription: {
      en: 'Watermark-free A4 ATS CV builder for Indonesian job seekers with deterministic 0–100 scoring, keyword matching, and instant PDF/DOCX export.',
      id: 'Pembuat CV ATS A4 bebas watermark untuk pencari kerja Indonesia dengan skor ATS 0–100 deterministik, pencocok kata kunci, dan ekspor PDF/DOCX instan.',
    },
    longDescription: {
      en: `AksaraCV eliminates surprise download paywalls for Indonesian job seekers by delivering a watermark-free A4 CV builder with real-time Harvard and ATS print preview plus instant PDF and DOCX export. Built with Next.js, React, TypeScript, and Tailwind CSS, featuring a deterministic 0–100 ATS scorer, keyword gap matcher, and an Indonesian AI co-writer backed by strict Zustand + Zod schema validation and mobile-first split-pane editing.`,
      id: `AksaraCV menghilangkan paywall unduhan mendadak bagi pencari kerja Indonesia melalui pembuat CV A4 bebas watermark dengan pratinjau cetak Harvard/ATS real-time serta ekspor PDF dan DOCX instan. Dibangun dengan Next.js, React, TypeScript, dan Tailwind CSS, dilengkapi penilai ATS 0–100 deterministik, pencocok kesenjangan kata kunci, dan co-writer AI berbahasa Indonesia dengan validasi skema ketat Zustand + Zod serta editor split-pane mobile-first.`,
    },
    technologies: ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS', 'Zustand', 'Zod'],
    category: 'web',
    featured: true,
    liveUrl: 'https://aksara-cv.nawawwow.my.id',
    metrics: [
      { value: '0–100', label: { en: 'Deterministic ATS Scorer', id: 'Skor ATS Deterministik' } },
      {
        value: '0 Paywall',
        label: { en: 'Watermark-Free PDF/DOCX', id: 'PDF/DOCX Bebas Watermark' },
      },
      { value: 'Real-Time', label: { en: 'A4 Split-Pane Preview', id: 'Pratinjau A4 Split-Pane' } },
    ],
    caseStudy: {
      challenge: {
        en: 'Most online CV builders lock Indonesian job seekers behind paywalls only after they spend an hour filling forms, or output multi-column designs that fail corporate ATS parsers.',
        id: 'Sebagian besar pembuat CV online mengunci pengguna di balik paywall setelah mereka mengisi data berjam-jam, atau menghasilkan layout multi-kolom yang gagal dibaca sistem ATS perusahaan.',
      },
      architecture: {
        en: 'Engineered a modular Next.js App Router + TypeScript workspace powered by Zustand state slices and strict Zod schemas. Paired a deterministic 0–100 ATS rule engine and job-description keyword matcher with an Indonesian AI co-writer and exact A4 print/DOCX pipelines.',
        id: 'Merancang workspace Next.js App Router + TypeScript modular dengan state slice Zustand dan skema validasi Zod ketat. Menggabungkan mesin aturan skor ATS 0–100 deterministik dan pencocok kata kunci lowongan dengan co-writer AI Indonesia serta pipeline ekspor A4 PDF/DOCX presisi.',
      },
      outcome: {
        en: 'Delivered a fast, mobile-first editing experience that lets candidates audit, refine, and export clean Harvard/ATS resumes immediately—demonstrating end-to-end SaaS product thinking from UX to schema safety.',
        id: 'Menghadirkan pengalaman penyuntingan cepat mobile-first yang memungkinkan kandidat mengaudit, menyempurnakan, dan mengekspor CV Harvard/ATS secara instan—membuktikan eksekusi produk SaaS dari UX hingga keamanan skema.',
      },
    },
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
    id: 'sar-mission-console',
    slug: 'sar-mission-console',
    title: 'Distributed Aviation SAR Mission Console',
    visualType: 'sar-console',
    role: { en: 'Solo Full-Stack Engineer', id: 'Solo Full-Stack Engineer' },
    context: {
      en: 'Internal R&D · PT. Falah Inovasi Teknologi',
      id: 'R&D Internal · PT. Falah Inovasi Teknologi',
    },
    shortDescription: {
      en: 'Multi-rig LAN mission dispatcher linking an Instructor PC to trainee simulator stations for real-time 60 FPS Search & Rescue scenarios.',
      id: 'Dispatcher misi LAN multi-rig yang menghubungkan Instructor PC ke stasiun simulator trainee untuk skenario Search & Rescue 60 FPS real-time.',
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
    metrics: [
      { value: '60 FPS', label: { en: 'Live Map & Cockpit UI', id: 'Peta & UI Kokpit Langsung' } },
      { value: '<16ms', label: { en: 'Telemetry Latency', id: 'Latensi Telemetri' } },
      { value: 'Multi-Rig', label: { en: 'LAN Mission Dispatch', id: 'Distribusi Misi LAN' } },
    ],
    caseStudy: {
      challenge: {
        en: 'Configuring Search & Rescue scenarios across multiple trainee flight simulator rigs manually slowed down R&D iterations and created high risk during live client demonstrations.',
        id: 'Mengonfigurasi skenario Search & Rescue di banyak stasiun simulator penerbangan secara manual memperlambat iterasi R&D dan berisiko tinggi saat demonstrasi klien langsung.',
      },
      architecture: {
        en: 'Solely architected a vertical stack combining an Electron + React + TypeScript Instructor Operating Station backed by local SQLite, a Node.js real-time bridge (REST API, WebSocket, UDP), and a native C++ Win32 Station Agent paired with a custom X-Plane 12 SDK SAR plugin.',
        id: 'Merancang vertical stack secara mandiri yang menggabungkan Instructor Operating Station berbasis Electron + React + TypeScript dengan SQLite lokal, bridge real-time Node.js (REST API, WebSocket, UDP), serta C++ Win32 Station Agent native dan plugin SAR X-Plane 12 SDK kustom.',
      },
      outcome: {
        en: 'Eliminated manual per-station setup during demos, sustained smooth 60 FPS moving-map tracking at sub-16ms telemetry latency, and enabled instant instructor cockpit intervention across LAN stations.',
        id: 'Menghilangkan konfigurasi manual per stasiun saat demo, menjaga pelacakan peta bergerak mulus 60 FPS pada latensi telemetri di bawah 16ms, serta memungkinkan intervensi kokpit instan lintas stasiun LAN.',
      },
    },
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
    id: 'feedpicker',
    slug: 'feedpicker',
    title: 'FeedPicker — AI Customer Feedback Analytics',
    visualType: 'feedpicker',
    role: { en: 'Capstone Team Lead & Cloud Engineer', id: 'Capstone Team Lead & Cloud Engineer' },
    context: {
      en: 'Bangkit Academy by Google · Distinction',
      id: 'Bangkit Academy oleh Google · Distinction',
    },
    shortDescription: {
      en: 'AI-integrated customer sentiment analytics and summarization platform for Indonesian SMEs deployed on Google Cloud.',
      id: 'Platform analitik sentimen dan ringkasan umpan balik pelanggan berbasis AI untuk UMKM Indonesia di Google Cloud.',
    },
    longDescription: {
      en: `FeedPicker is a capstone project from Bangkit Academy 2023 built by a 6-member cross-functional team (Machine Learning, Mobile Android, Cloud Computing). It enables Indonesian SMEs to analyze and summarize customer sentiment automatically via secure RESTful APIs (Node.js, Hapi.js, SQL) and LSTM machine learning inference deployed on Google Cloud Platform (Cloud Run, App Engine, Compute Engine, Cloud Storage, Cloud Build CI/CD).`,
      id: `FeedPicker adalah proyek capstone Bangkit Academy 2023 yang dibangun oleh tim lintas fungsi 6 anggota (Machine Learning, Mobile Android, Cloud Computing). Memungkinkan UMKM Indonesia menganalisis dan meringkas sentimen pelanggan secara otomatis melalui RESTful API aman (Node.js, Hapi.js, SQL) dan inferensi LSTM di Google Cloud Platform (Cloud Run, App Engine, Compute Engine, Cloud Storage, Cloud Build CI/CD).`,
    },
    technologies: ['Node.js', 'Hapi.js', 'SQL', 'GCP', 'Cloud Run', 'Python', 'Machine Learning'],
    category: 'cloud',
    featured: true,
    metrics: [
      { value: 'Distinction', label: { en: 'Top Cohort Honor', id: 'Predikat Terbaik Cohort' } },
      { value: '6 Members', label: { en: 'Cross-Functional Team', id: 'Tim Lintas Fungsi' } },
      { value: 'GCP CI/CD', label: { en: 'Containerized Cloud Run', id: 'Kontainer Cloud Run' } },
    ],
    caseStudy: {
      challenge: {
        en: 'Indonesian SMEs receive hundreds of unstructured customer reviews across channels and lack affordable automated tools to extract sentiment trends and actionable summaries.',
        id: 'UMKM Indonesia menerima ratusan ulasan pelanggan tidak terstruktur di berbagai kanal dan kesulitan mengekstrak tren sentimen serta ringkasan tindakan secara terjangkau.',
      },
      architecture: {
        en: 'Led 6 engineers across Mobile Android, Machine Learning, and Cloud tracks. Built secure Node.js (Hapi.js) RESTful APIs backed by SQL and automated containerized deployment across GCP Cloud Run, App Engine, Compute Engine, Cloud Storage, and Cloud Build CI/CD for LSTM inference.',
        id: 'Memimpin 6 engineer lintas jalur Mobile Android, Machine Learning, dan Cloud. Membangun RESTful API Node.js (Hapi.js) aman berbasis SQL dan mengotomatisasi deployment kontainer di GCP Cloud Run, App Engine, Compute Engine, Cloud Storage, dan Cloud Build CI/CD untuk inferensi LSTM.',
      },
      outcome: {
        en: 'Shipped an integrated Android + AI + Cloud platform on schedule, earning the highest Distinction (Top Graduate) recognition in Bangkit Academy led by Google, GoTo, and Traveloka.',
        id: 'Merilis platform Android + AI + Cloud terintegrasi tepat waktu hingga meraih penghargaan tertinggi Distinction (Top Graduate) di Bangkit Academy oleh Google, GoTo, dan Traveloka.',
      },
    },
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
    visualType: 'resume-platform',
    role: { en: 'Creator & Frontend Engineer', id: 'Kreator & Frontend Engineer' },
    context: { en: 'Open-Source Tooling · 2026', id: 'Tooling Open-Source · 2026' },
    shortDescription: {
      en: 'Type-safe React 19 + Vite + Tailwind v4 resume platform with Modern & Pure Harvard A4 templates and a zero-dependency OpenXML ATS DOCX generator.',
      id: 'Platform CV React 19 + Vite + Tailwind v4 bertipe ketat dengan dual template A4 (Modern & Pure Harvard) dan generator OpenXML ATS DOCX tanpa dependency.',
    },
    longDescription: {
      en: `A Single Source of Truth (resume.json) resume engineering platform built with React 19, TypeScript, Vite, and Tailwind CSS v4. Renders both a Modern Visual CV and a monochrome Pure Harvard ATS CV at exact 2-page A4 print fidelity, synchronized with a zero-dependency Node.js OpenXML generator for ATS-compliant Microsoft Word (.docx) exports.`,
      id: `Platform rekayasa CV berbasis Single Source of Truth (resume.json) dengan React 19, TypeScript, Vite, dan Tailwind CSS v4. Merender CV Modern Visual sekaligus CV Pure Harvard ATS monokrom dengan presisi cetak 2 halaman A4, tersinkronisasi dengan generator OpenXML Node.js tanpa dependency eksternal untuk ekspor Microsoft Word (.docx) ramah ATS.`,
    },
    technologies: ['React.js', 'TypeScript', 'Vite', 'Tailwind CSS', 'Node.js'],
    category: 'tool',
    featured: false,
    githubUrl: 'https://github.com/nawawwow/nawawwow-resume',
    metrics: [
      { value: '1 JSON', label: { en: 'Single Source of Truth', id: 'Single Source of Truth' } },
      {
        value: '3 Exports',
        label: { en: 'Modern PDF · Harvard · DOCX', id: 'Modern PDF · Harvard · DOCX' },
      },
    ],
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
    visualType: 'minecraft',
    role: { en: 'Infrastructure Architect & Admin', id: 'Arsitek Infrastruktur & Admin' },
    context: { en: 'Community Cloud Operations · 2024', id: 'Operasional Cloud Komunitas · 2024' },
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
    metrics: [
      { value: '68 Players', label: { en: 'Registered Community', id: 'Pemain Terdaftar' } },
      { value: 'Azure → GCP', label: { en: 'Cloud Migration', id: 'Migrasi Cloud' } },
    ],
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
    visualType: 'community',
    role: { en: 'Founder & Lead Developer', id: 'Pendiri & Lead Developer' },
    context: { en: 'Campus Community Hub · 2024', id: 'Hub Komunitas Kampus · 2024' },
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
    metrics: [{ value: '211', label: { en: 'Registered Members', id: 'Anggota Terdaftar' } }],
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
