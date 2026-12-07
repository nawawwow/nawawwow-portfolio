import type { LocalizedText } from '@/lib/i18n';

export type ProjectVisualType =
  | 'aksaracv'
  | 'pantau-asn'
  | 'sar-console'
  | 'feedpicker'
  | 'resume-platform'
  | 'minecraft'
  | 'community';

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
    title: 'AksaraCV — AI-Powered Harvard ATS CV Studio',
    visualType: 'aksaracv',
    role: { en: 'Creator & Full-Stack Engineer', id: 'Kreator & Full-Stack Engineer' },
    context: {
      en: 'Live Product · v1.10.0 · 2025 – Present',
      id: 'Produk Live · v1.10.0 · 2025 – Sekarang',
    },
    shortDescription: {
      en: 'Watermark-free A4 Next.js 16 + React 19 CV studio featuring Google Docs-style pagination, 0–100 ATS scoring, 5 Gemini AI workflows (Voice Interview Coach & TTS, EN/ID translate, PDF/DOCX import), and vector PDF/DOCX export.',
      id: 'Studio CV A4 Next.js 16 + React 19 bebas watermark dengan paginasi ala Google Docs, skor ATS 0–100 deterministik, 5 alur Gemini AI (Wawancara Karier AI & TTS, terjemahan EN/ID, impor PDF/DOCX), serta ekspor PDF vektor & DOCX.',
    },
    longDescription: {
      en: `AksaraCV eliminates surprise download paywalls for job seekers by delivering a local-first, watermark-free Pure Harvard A4 CV studio built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, Zustand, and IndexedDB. Features Google Docs-style live A4 pagination, a deterministic 0–100 ATS scorer, JD keyword gap matcher, server-side vector PDF (PDFKit) & OOXML DOCX generation with 1:1 typography parity, and 5 rate-limited Gemini AI endpoints (Career Coach interview + Gemini 3.8 Flash TTS narration, cross-language EN/ID translation, multimodal PDF/DOCX import, and bullet rewriting) backed by strict Zod v4 validation, 155 Vitest unit/integration tests across 28 test files, and Playwright E2E coverage.`,
      id: `AksaraCV menghilangkan paywall unduhan mendadak melalui studio CV Pure Harvard A4 local-first tanpa watermark yang dibangun dengan Next.js 16, React 19, TypeScript, Tailwind CSS v4, Zustand, dan IndexedDB. Dilengkapi paginasi A4 real-time ala Google Docs, penilai ATS 0–100 deterministik, pencocok kata kunci lowongan, ekspor PDF vektor (PDFKit) & OOXML DOCX dengan paritas tata letak 1:1, serta 5 endpoint Gemini AI (Wawancara Karier AI + narasi suara Gemini 3.8 Flash TTS, terjemahan lintas bahasa EN/ID, impor PDF/DOCX multimodal, dan co-writer) dengan validasi ketat Zod v4, 155 tes Vitest di 28 file, dan Playwright E2E.`,
    },
    technologies: [
      'Next.js',
      'React.js',
      'TypeScript',
      'Tailwind CSS',
      'Zustand',
      'Zod',
      'Gemini API',
      'PDFKit',
      'Vitest',
      'Playwright',
    ],
    category: 'web',
    featured: true,
    githubUrl: 'https://github.com/nawawwow/aksara-cv',
    liveUrl: 'https://aksara-cv.nawawwow.my.id',
    metrics: [
      {
        value: '155 Tests',
        label: { en: 'Vitest + Playwright E2E', id: 'Vitest + Playwright E2E' },
      },
      {
        value: '5 AI Routes',
        label: { en: 'Gemini 4 & 3.8 Flash TTS', id: 'Gemini 4 & 3.8 Flash TTS' },
      },
      {
        value: '0 Paywall',
        label: { en: '1:1 Vector PDF & DOCX', id: 'PDF Vektor & DOCX 1:1' },
      },
    ],
    caseStudy: {
      challenge: {
        en: 'Most online CV builders lock job seekers behind paywalls after filling out forms, output multi-column layouts that break ATS parsers, and suffer from layout drift between browser previews and exported files.',
        id: 'Sebagian besar pembuat CV online mengunci pengguna di balik paywall setelah mengisi formulir, menghasilkan layout multi-kolom yang gagal dibaca ATS, atau mengalami perbedaan layout antara pratinjau web dan hasil unduhan.',
      },
      architecture: {
        en: 'Engineered a local-first Next.js 16 + React 19 + TypeScript workspace backed by Zustand + IndexedDB, deterministic ATS rubric scoring, and exact 1:1 typography parity across DOM pagination, PDFKit vector rendering, and OOXML DOCX generation, plus 5 Zod-validated Gemini AI endpoints with sliding-window rate guards.',
        id: 'Merancang workspace local-first Next.js 16 + React 19 + TypeScript dengan Zustand + IndexedDB, mesin aturan skor ATS deterministik, paritas tipografi 1:1 di DOM, PDFKit vektor, dan OOXML DOCX, serta 5 endpoint Gemini AI tervalidasi Zod dengan rate guard.',
      },
      outcome: {
        en: 'Shipped publicly to v1.10.0 at aksara-cv.nawawwow.my.id with WCAG 2.2 AA polish, strict CSP security headers, and automated verification spanning 155 Vitest tests and cross-viewport Playwright E2E suites.',
        id: 'Dirilis publik hingga v1.10.0 di aksara-cv.nawawwow.my.id dengan aksesibilitas WCAG 2.2 AA, header keamanan CSP ketat, serta verifikasi otomatis mencakup 155 tes Vitest dan suite E2E Playwright.',
      },
    },
    highlights: {
      en: [
        'Watermark-free Google Docs-style A4 builder with 1:1 PDFKit vector & OOXML DOCX export',
        '5 Gemini AI routes: 6-stage Career Coach with single-call TTS, EN/ID translation, PDF/DOCX import, and rewrite',
        'Deterministic 0–100 ATS scorer, JD keyword gap matcher, and strict Zod v4 + IndexedDB local persistence',
        'Verified with 155 Vitest tests (28 files), Playwright cross-viewport E2E, and WCAG 2.2 AA compliance',
      ],
      id: [
        'Editor A4 ala Google Docs bebas watermark dengan ekspor PDF vektor PDFKit & OOXML DOCX 1:1',
        '5 endpoint Gemini AI: Wawancara Karier AI 6 tahap dengan TTS, terjemahan EN/ID, impor PDF/DOCX, dan rewrite',
        'Skor ATS 0–100 deterministik, pencocok kata kunci lowongan, serta persistensi lokal IndexedDB + Zod v4',
        'Terverifikasi 155 tes Vitest (28 file), Playwright E2E lintas viewport, dan standar WCAG 2.2 AA',
      ],
    },
    date: '2026-12-02',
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
    id: 'pantau-asn',
    slug: 'pantau-asn',
    title: 'PantauASN — CPNS 2026 Formation Radar & Alert Platform',
    visualType: 'pantau-asn',
    role: { en: 'Creator & Full-Stack Engineer', id: 'Kreator & Full-Stack Engineer' },
    context: { en: 'Live Civic Tech Product · 2026', id: 'Produk Civic Tech Live · 2026' },
    shortDescription: {
      en: 'CPNS 2026 formation tracker across 24 Central Agencies featuring smart major matching, PP 5/2024 THP calculation, passwordless /radar dashboard, and automated Email/WhatsApp alerts.',
      id: 'Pelacak formasi CPNS 2026 di 24 Instansi Pusat dengan smart matching prodi serumpun, kalkulasi THP PP 5/2024, dasbor /radar tanpa password, dan notifikasi Email/WhatsApp otomatis.',
    },
    longDescription: {
      en: `PantauASN helps Indonesian civil service (CASN/CPNS 2026) applicants monitor phased formation announcements across 24 Central Government Ministries & Agencies (KepmenPANRB No. 613/2026) without manual checking. Built with Next.js 16 App Router, React 19, strict TypeScript, Neon Serverless PostgreSQL, Drizzle ORM, and Tailwind CSS v4—featuring a 3-step preference wizard (/mulai), passwordless magic-token dashboard (/radar), deterministic Take-Home Pay calculator (PP No. 5/2024 & PMK No. 32/2025), 3-hour Vercel Schedules portal diff monitoring, AI PDF curator studio (/admin), and deduplicated multi-channel notification fan-out.`,
      id: `PantauASN membantu pelamar CASN/CPNS 2026 memantau rilis bertahap pengumuman formasi di 24 Instansi Pusat (KepmenPANRB No. 613/2026) tanpa pengecekan manual. Dibangun dengan Next.js 16 App Router, React 19, TypeScript ketat, Neon Serverless PostgreSQL, Drizzle ORM, dan Tailwind CSS v4—mencakup wizard preferensi 3 langkah (/mulai), dasbor radar tanpa password (/radar), kalkulator estimasi gaji THP deterministik (PP No. 5/2024 & PMK No. 32/2025), pemantauan perubahan portal 3-jam via Vercel Schedules, studio kurator PDF berbantuan AI (/admin), serta pengiriman notifikasi multi-kanal terdeduplikasi.`,
    },
    technologies: [
      'Next.js',
      'React.js',
      'TypeScript',
      'PostgreSQL',
      'Drizzle ORM',
      'Tailwind CSS',
      'Zod',
      'Vercel Schedules',
    ],
    category: 'web',
    featured: false,
    githubUrl: 'https://github.com/nawawwow/pantau-asn',
    liveUrl: 'https://pantau-asn.nawawwow.my.id',
    metrics: [
      { value: '24 Agencies', label: { en: 'KepmenPANRB 613/2026', id: 'KepmenPANRB 613/2026' } },
      { value: '3h Cron', label: { en: 'Portal Diff Monitor', id: 'Monitor Perubahan Portal' } },
      { value: '27 Tests', label: { en: 'Vitest Automated Suite', id: 'Suite Otomatis Vitest' } },
    ],
    caseStudy: {
      challenge: {
        en: 'Central ministry CPNS 2026 formations open in staggered batches across 24 separate portals, forcing applicants to manually re-check agency PDFs while risking privacy if platforms request NIK or SSCASN credentials.',
        id: 'Pengumuman formasi CPNS 2026 terbit bertahap di 24 portal kementerian/lembaga terpisah sehingga pelamar harus memantau PDF secara manual, sementara layanan pihak ketiga sering berisiko meminta data sensitif NIK.',
      },
      architecture: {
        en: 'Architected a full-stack Next.js 16 + Neon Serverless PostgreSQL + Drizzle ORM application using passwordless magic tokens, 3-hour Vercel Schedules metadata diffing (ETag/Last-Modified), hybrid AI PDF ingestion in an authenticated /admin curator flow, and idempotent Email/WhatsApp alert fan-out.',
        id: 'Merancang aplikasi full-stack Next.js 16 + Neon Serverless PostgreSQL + Drizzle ORM menggunakan magic token tanpa password, pemantauan metadata portal 3-jam lewat Vercel Schedules, ekstraksi PDF AI pada studio kurator /admin, dan pengiriman notifikasi terdeduplikasi.',
      },
      outcome: {
        en: 'Launched live at pantau-asn.nawawwow.my.id under AGPL-3.0 with Diátaxis technical documentation, WCAG AA Civic Editorial tokens, and 27 passing unit and API integration tests.',
        id: 'Dirilis live di pantau-asn.nawawwow.my.id berlisensi AGPL-3.0 lengkap dengan dokumentasi teknis Diátaxis, token desain Civic Editorial WCAG AA, dan 27 tes unit serta integrasi API yang lulus.',
      },
    },
    highlights: {
      en: [
        'Smart education & sibling-major (prodi serumpun) matching plus deterministic PP 5/2024 THP simulator',
        'Passwordless magic-token dashboard (/radar) & 3-step onboarding wizard (/mulai) storing zero NIK data',
        'Neon Serverless PostgreSQL + Drizzle ORM schema, 3-hour Vercel Schedules cron, and AI PDF curator studio',
        'Verified with 27 Vitest tests across matching, THP calculation, session, fan-out, and API routes',
      ],
      id: [
        'Pencocokan prodi eksak & serumpun serta simulasi gaji THP deterministik (PP No. 5/2024)',
        'Dasbor /radar tanpa password & wizard 3 langkah (/mulai) tanpa menyimpan data sensitif NIK',
        'Skema Neon Serverless PostgreSQL + Drizzle ORM, cron Vercel Schedules 3-jam, dan studio kurator AI PDF',
        'Terverifikasi 27 tes Vitest mencakup matcher, kalkulasi THP, sesi, fan-out notifikasi, dan API routes',
      ],
    },
    date: '2026-11-30',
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
