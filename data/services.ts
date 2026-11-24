import type { LocalizedText } from '@/lib/i18n';

export type ServiceId = 'web-mvp' | 'realtime-desktop' | 'audit-cloud';

export type ServicePackage = {
  id: ServiceId;
  icon: 'rocket' | 'desktop' | 'server';
  title: LocalizedText;
  audience: LocalizedText;
  summary: LocalizedText;
  duration: LocalizedText;
  pricingNote: LocalizedText;
  deliverables: { en: string[]; id: string[] };
  stack: string[];
};

export type EngagementStep = {
  number: string;
  title: LocalizedText;
  description: LocalizedText;
};

export type CredibilityMetric = {
  id: string;
  value: string;
  label: LocalizedText;
  detail: LocalizedText;
};

export const credibilityMetrics: CredibilityMetric[] = [
  {
    id: 'telemetry',
    value: '60 FPS · <16ms',
    label: { en: 'Real-Time Interface Craft', id: 'Presisi Antarmuka Real-Time' },
    detail: {
      en: 'Aviation cockpit & tactical telemetry latency',
      id: 'Latensi telemetri kokpit aviasi & konsol taktis',
    },
  },
  {
    id: 'delivery',
    value: 'End-to-End',
    label: { en: 'Solo Vertical Ownership', id: 'Eksekusi Mandiri End-to-End' },
    detail: {
      en: 'From C++ / Node.js APIs to Next.js & Electron UI',
      id: 'Dari C++ / Node.js API hingga UI Next.js & Electron',
    },
  },
  {
    id: 'academic',
    value: '3.72 / 4.00',
    label: { en: 'Cum Laude S.Kom', id: 'Cum Laude S.Kom' },
    detail: {
      en: 'Software Engineering, Telkom University',
      id: 'Software Engineering, Telkom University',
    },
  },
  {
    id: 'bangkit',
    value: 'Distinction',
    label: { en: 'Top Graduate · Google', id: 'Top Graduate · Google' },
    detail: {
      en: 'Bangkit Academy Cloud Computing & Capstone Lead',
      id: 'Bangkit Academy Cloud Computing & Capstone Lead',
    },
  },
];

export const services: ServicePackage[] = [
  {
    id: 'web-mvp',
    icon: 'rocket',
    title: {
      en: 'Web App & SaaS MVP',
      id: 'Web App & SaaS MVP',
    },
    audience: {
      en: 'For founders, startups & growing businesses',
      id: 'Untuk founder, startup & bisnis berkembang',
    },
    summary: {
      en: 'Turn your product idea into a fast, maintainable, production-ready web application without agency overhead.',
      id: 'Ubah ide produk Anda menjadi aplikasi web siap produksi yang cepat dan mudah dirawat tanpa birokrasi agensi.',
    },
    duration: { en: '2 – 6 weeks', id: '2 – 6 minggu' },
    pricingNote: { en: 'Custom quote based on scope', id: 'Penawaran sesuai cakupan proyek' },
    deliverables: {
      en: [
        'Next.js / React + strict TypeScript frontend & responsive UI',
        'Clean REST API, database schema & input validation',
        'SEO, Core Web Vitals optimization & production deployment',
        'Clean documentation & full source code handover',
      ],
      id: [
        'Frontend Next.js / React + TypeScript ketat & UI responsif',
        'REST API rapi, skema database & validasi data terstruktur',
        'Optimasi SEO, Core Web Vitals & deployment produksi',
        'Dokumentasi jelas & serah terima penuh source code',
      ],
    },
    stack: ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'SQL'],
  },
  {
    id: 'realtime-desktop',
    icon: 'desktop',
    title: {
      en: 'Real-Time Dashboards & Desktop Apps',
      id: 'Dashboard Real-Time & Aplikasi Desktop',
    },
    audience: {
      en: 'For B2B operations, telemetry & internal tools',
      id: 'Untuk operasional B2B, telemetri & internal tools',
    },
    summary: {
      en: 'High-frame-rate monitoring consoles, operator stations, and cross-platform desktop apps connected to live data streams.',
      id: 'Konsol pemantauan berkecepatan tinggi, stasiun operator, dan aplikasi desktop lintas platform yang terhubung ke stream data langsung.',
    },
    duration: { en: '3 – 8 weeks', id: '3 – 8 minggu' },
    pricingNote: { en: 'Custom quote based on scope', id: 'Penawaran sesuai cakupan proyek' },
    deliverables: {
      en: [
        '60 FPS dashboards, live maps & operator control interfaces',
        'Electron.js desktop apps with local SQLite & native IPC',
        'Low-latency WebSocket, UDP/TCP & C++ bridge integration',
        'Offline-resilient state handling & scenario automation',
      ],
      id: [
        'Dashboard 60 FPS, peta interaktif & antarmuka kontrol operator',
        'Aplikasi desktop Electron.js dengan SQLite lokal & IPC native',
        'Integrasi WebSocket, UDP/TCP & bridge C++ berlatensi rendah',
        'Pengelolaan state tangguh & otomatisasi skenario operasional',
      ],
    },
    stack: ['Electron.js', 'React.js', 'TypeScript', 'WebSocket', 'SQLite', 'C++'],
  },
  {
    id: 'audit-cloud',
    icon: 'server',
    title: {
      en: 'Technical Audit, API & Cloud Setup',
      id: 'Audit Teknis, API & Setup Cloud',
    },
    audience: {
      en: 'For teams scaling or stabilizing an existing product',
      id: 'Untuk tim yang ingin mempercepat atau menstabilkan produk',
    },
    summary: {
      en: 'Eliminate frontend bottlenecks, harden unstable APIs, and containerize your deployment pipeline on Google Cloud.',
      id: 'Hilangkan bottleneck frontend, perkuat API yang kurang stabil, dan otomatisasi pipeline deployment di Google Cloud.',
    },
    duration: { en: '1 – 2 weeks', id: '1 – 2 minggu' },
    pricingNote: { en: 'Custom quote based on scope', id: 'Penawaran sesuai cakupan proyek' },
    deliverables: {
      en: [
        'Performance, accessibility & architecture bottleneck audit',
        'TypeScript migration & modular refactoring without downtime',
        'Node.js RESTful API design & SQL query optimization',
        'Google Cloud Run / CI-CD setup & deployment handbook',
      ],
      id: [
        'Audit menyeluruh performa, aksesibilitas & arsitektur kode',
        'Migrasi TypeScript & refactoring modular tanpa gangguan',
        'Perancangan RESTful API Node.js & optimasi kueri SQL',
        'Setup Google Cloud Run / CI-CD & panduan operasional rilis',
      ],
    },
    stack: ['Google Cloud', 'Cloud Run', 'Node.js', 'Hapi.js', 'TypeScript', 'Linux'],
  },
];

export const engagementSteps: EngagementStep[] = [
  {
    number: '01',
    title: { en: '15-Min Discovery', id: 'Diskusi Awal 15 Menit' },
    description: {
      en: 'Share your product goal, constraints, and deadline via WhatsApp or quick call.',
      id: 'Sampaikan target produk, kendala, dan tenggat waktu Anda lewat WhatsApp atau panggilan singkat.',
    },
  },
  {
    number: '02',
    title: { en: 'Fixed Scope & Proposal', id: 'Cakupan & Proposal Jelas' },
    description: {
      en: 'Within 24–48 hours you receive clear architecture, milestones, and fixed pricing.',
      id: 'Dalam 24–48 jam Anda menerima rincian arsitektur, milestone, dan estimasi biaya pasti.',
    },
  },
  {
    number: '03',
    title: { en: 'Weekly Demos & Build', id: 'Build & Demo Mingguan' },
    description: {
      en: 'Transparent progress with staging previews every week—no disappearing acts.',
      id: 'Progres transparan dengan pratinjau staging setiap minggu tanpa komunikasi yang terputus.',
    },
  },
  {
    number: '04',
    title: { en: 'Launch & Handover', id: 'Rilis & Serah Terima' },
    description: {
      en: 'Production deploy, clean repository handover, documentation, and post-launch support.',
      id: 'Deploy produksi, serah terima repositori bersih, dokumentasi, dan dukungan pasca-rilis.',
    },
  },
];
