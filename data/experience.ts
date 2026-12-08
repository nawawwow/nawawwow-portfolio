export type Experience = {
  id: string;
  position: { en: string; id: string };
  company: { en: string; id: string };
  location: string;
  type: 'work' | 'organization' | 'bootcamp';
  startDate: string;
  endDate: string | 'present';
  url?: string;
  logo?: string;
  description: {
    en: string;
    id: string;
  };
  achievements: {
    en: string[];
    id: string[];
  };
  technologies?: string[];
};

export const experiences: Experience[] = [
  {
    id: 'falah-inovasi-teknologi',
    position: {
      en: 'Simulator Developer (Full-Stack Software Engineer — React, TypeScript, Node.js)',
      id: 'Simulator Developer (Full-Stack Software Engineer — React, TypeScript, Node.js)',
    },
    company: { en: 'PT. Falah Inovasi Teknologi', id: 'PT. Falah Inovasi Teknologi' },
    location: 'South Jakarta, DKI Jakarta, Indonesia',
    type: 'work',
    startDate: '2024-10-01',
    endDate: 'present',
    url: 'https://www.linkedin.com/company/pt-falah-inovasi-teknologi',
    description: {
      en: 'Part of the R&D engineering team driving aviation and tactical simulation systems—solely architecting and delivering end-to-end vertical stacks across React, TypeScript, Node.js, Electron.js, and C++.',
      id: 'Bagian dari tim R&D engineering untuk sistem simulasi penerbangan dan taktis—memegang kepemilikan penuh perancangan dan implementasi vertical stack end-to-end lintas React, TypeScript, Node.js, Electron.js, dan C++.',
    },
    achievements: {
      en: [
        'Delivered 60 FPS cockpit instruments, interactive moving maps, and monitoring dashboards at sub-16ms telemetry latency for real-time aviation and tactical interfaces (React, TypeScript, Tailwind CSS).',
        'Automated scenario initialization, mission parameters, and live session controls through a desktop Instructor Operating Station (IOS), accelerating R&D iteration and client demonstrations (Electron.js, React).',
        'Solely architected and delivered the end-to-end vertical stack—from custom C++ plugins (X-Plane 12 SDK, VBS4) to a Node.js real-time bridge (WebSocket, UDP/TCP, Electron IPC)—turning raw simulator streams into functional prototypes.',
        'Built a multi-rig LAN Search & Rescue (SAR) mission console with live Leaflet tracking, SQLite state management, and a native C++ Win32 Station Agent exchanging JSON missions over REST API and UDP.',
      ],
      id: [
        'Menghadirkan instrumen kokpit 60 FPS, peta bergerak interaktif, dan dashboard pemantauan dengan latensi telemetri di bawah 16ms untuk antarmuka aviasi dan taktis real-time (React, TypeScript, Tailwind CSS).',
        'Mengotomatisasi inisialisasi skenario, parameter misi, dan kontrol sesi langsung melalui desktop Instructor Operating Station (IOS) yang mempercepat iterasi R&D dan demo klien (Electron.js, React).',
        'Merancang dan membangun vertical stack end-to-end secara mandiri—dari plugin C++ kustom (X-Plane 12 SDK, VBS4) hingga bridge real-time Node.js (WebSocket, UDP/TCP, Electron IPC)—mengubah stream simulator mentah menjadi prototipe fungsional.',
        'Membangun konsol misi Search & Rescue (SAR) multi-rig berbasis LAN dengan pelacakan Leaflet langsung, state SQLite, serta C++ Win32 Station Agent yang bertukar misi JSON melalui REST API dan UDP.',
      ],
    },
    technologies: [
      'React.js',
      'TypeScript',
      'Node.js',
      'Electron.js',
      'Tailwind CSS',
      'C++',
      'X-Plane 12 SDK',
      'VBS4',
      'WebSocket',
      'SQLite',
    ],
  },
  {
    id: 'komunitas-wibu-tup',
    position: { en: 'Founder & Chairman', id: 'Pendiri & Ketua Umum' },
    company: {
      en: 'Wibu Community of Telkom University Purwokerto',
      id: 'Komunitas Wibu Telkom University Purwokerto',
    },
    location: 'Purwokerto, Central Java, Indonesia',
    type: 'organization',
    startDate: '2023-07-01',
    endDate: '2024-10-01',
    description: {
      en: 'Founded and scaled an official student community to 211 registered members while architecting its cloud-hosted Linux VPS game server infrastructure.',
      id: 'Mendirikan dan men-scaling komunitas mahasiswa resmi hingga 211 anggota terdaftar sekaligus merancang infrastruktur server game VPS Linux berbasis cloud.',
    },
    achievements: {
      en: [
        'Founded and scaled an official student community to 211 registered members, establishing formal governance (AD/ART, SOPs) and executive structure.',
        'Directed a Japanese Culture & Career Seminar, drove campus brand awareness, and forged an institutional partnership with STMIK Widya Utama Purwokerto (SEES Anime Club).',
        'Architected and administered a Linux VPS community server migrated from Microsoft Azure to Google Cloud Platform, sustaining reliable uptime for 68 registered players and 5–8 daily active users.',
      ],
      id: [
        'Mendirikan dan men-scaling komunitas mahasiswa resmi hingga 211 anggota terdaftar, menyusun tata kelola formal (AD/ART, SOP) dan struktur kepengurusan.',
        'Mengarahkan Japanese Culture & Career Seminar, meningkatkan kesadaran merek di lingkungan kampus, serta menjalin kemitraan institusional dengan STMIK Widya Utama Purwokerto (SEES Anime Club).',
        'Merancang dan mengelola server komunitas VPS Linux yang dimigrasi dari Microsoft Azure ke Google Cloud Platform dengan uptime andal untuk 68 pemain terdaftar dan 5–8 pengguna aktif harian.',
      ],
    },
    technologies: [
      'Leadership',
      'Community Management',
      'Event Management',
      'Strategic Partnerships',
      'Linux',
      'GCP',
      'Microsoft Azure',
    ],
  },
  {
    id: 'bangkit-academy',
    position: {
      en: 'Cloud Computing Cohort & Capstone Team Lead',
      id: 'Cloud Computing Cohort & Capstone Team Lead',
    },
    company: {
      en: 'Bangkit Academy led by Google, GoTo, and Traveloka',
      id: 'Bangkit Academy oleh Google, GoTo, dan Traveloka',
    },
    location: 'Indonesia',
    type: 'bootcamp',
    startDate: '2023-08-01',
    endDate: '2024-01-01',
    description: {
      en: 'Graduated with Distinction (Top Graduate) in Cloud Computing and led a 6-member cross-functional capstone team (ML, Android, Cloud) to ship FeedPicker on schedule.',
      id: 'Lulus dengan predikat Distinction (Top Graduate) di jalur Cloud Computing dan memimpin tim capstone lintas fungsi 6 orang (ML, Android, Cloud) untuk merilis FeedPicker tepat waktu.',
    },
    achievements: {
      en: [
        'Graduated with the highest Distinction (Top Graduate) honor across Google, GoTo, and Traveloka Cloud Computing specialization, outperforming cohort benchmarks.',
        'Led a 6-member cross-functional team (ML, Android, Cloud) through agile sprints and system integration to ship the FeedPicker AI capstone platform on schedule.',
        'Built secure RESTful APIs with Node.js (Hapi.js) and SQL databases, and automated deployment on GCP (Cloud Run, App Engine, Compute Engine, Cloud Storage, Cloud Build CI/CD).',
      ],
      id: [
        'Lulus dengan predikat tertinggi Distinction (Top Graduate) di spesialisasi Cloud Computing oleh Google, GoTo, dan Traveloka, melampaui benchmark cohort.',
        'Memimpin tim lintas fungsi 6 anggota (ML, Android, Cloud) melalui agile sprint dan integrasi sistem untuk merilis platform capstone AI FeedPicker tepat waktu.',
        'Membangun RESTful API aman dengan Node.js (Hapi.js) dan database SQL, serta mengotomatisasi deployment di GCP (Cloud Run, App Engine, Compute Engine, Cloud Storage, Cloud Build CI/CD).',
      ],
    },
    technologies: [
      'GCP',
      'Cloud Run',
      'Node.js',
      'Hapi.js',
      'SQL',
      'Python',
      'Agile Methodologies',
    ],
  },
  {
    id: 'dpm-se-ittp',
    position: { en: 'Head of Legislative Body', id: 'Ketua Badan Legislatif' },
    company: {
      en: 'DPM SE ITTP (Student Representative Council)',
      id: 'DPM SE ITTP (Dewan Perwakilan Mahasiswa Software Engineering)',
    },
    location: 'Purwokerto, Central Java, Indonesia',
    type: 'organization',
    startDate: '2023-07-01',
    endDate: '2024-07-01',
    description: {
      en: 'Established the first departmental legislative body for Software Engineering at ITTP, formalizing student governance and legislative assemblies.',
      id: 'Mendirikan badan legislatif tingkat program studi pertama untuk Software Engineering di ITTP, memformalkan tata kelola mahasiswa dan sidang legislatif.',
    },
    achievements: {
      en: [
        'Established the first departmental legislative body for Software Engineering at ITTP, formalizing student governance.',
        'Chaired parliamentary sessions and student assemblies to ratify departmental regulations and annual budgets.',
      ],
      id: [
        'Mendirikan badan legislatif pertama di tingkat program studi Software Engineering ITTP, memformalkan tata kelola organisasi mahasiswa.',
        'Memimpin sidang paripurna dan musyawarah mahasiswa untuk mengesahkan regulasi prodi serta anggaran tahunan.',
      ],
    },
    technologies: ['Leadership', 'Public Speaking', 'Operational Frameworks'],
  },
  {
    id: 'hmse-tup',
    position: { en: 'President', id: 'Ketua Himpunan Mahasiswa (President)' },
    company: {
      en: 'Software Engineering Student Association (HMSE) — Telkom University Purwokerto',
      id: 'Himpunan Mahasiswa Software Engineering (HMSE) — Telkom University Purwokerto',
    },
    location: 'Purwokerto, Central Java, Indonesia',
    type: 'organization',
    startDate: '2022-06-01',
    endDate: '2023-07-01',
    description: {
      en: 'Directed 43 officers across 6 departments to deliver 30 programs at an 83.33% completion rate and steered official regional integration into PERMIKOMNAS.',
      id: 'Memimpin 43 pengurus di 6 departemen untuk mengeksekusi 30 program kerja (tingkat penyelesaian 83.33%) serta mengarahkan integrasi resmi ke PERMIKOMNAS.',
    },
    achievements: {
      en: [
        'Directed 43 officers across 6 departments to deliver 30 programs at an 83.33% completion rate—including 26 Ngoprek technical workshops and 9 SERABI social initiatives with Dompet Dhuafa.',
        'Steered official regional integration into PERMIKOMNAS Wilayah VII Central Java and standardized cross-departmental legal drafting (AD/ART and SOPs).',
      ],
      id: [
        'Memimpin 43 pengurus di 6 departemen untuk menjalankan 30 program kerja dengan tingkat penyelesaian 83.33%—termasuk 26 pelatihan teknis Ngoprek dan 9 kegiatan sosial SERABI bersama Dompet Dhuafa.',
        'Mengarahkan integrasi resmi tingkat wilayah ke PERMIKOMNAS Wilayah VII Jawa Tengah dan menstandarkan penyusunan dokumen hukum organisasi (AD/ART dan SOP).',
      ],
    },
    technologies: ['Leadership', 'Strategic Planning', 'Project Management', 'Public Speaking'],
  },
  {
    id: 'dicoding-kampus-merdeka',
    position: {
      en: 'Front-End Web and React Developer',
      id: 'Front-End Web and React Developer',
    },
    company: { en: 'Dicoding Indonesia', id: 'Dicoding Indonesia' },
    location: 'Indonesia',
    type: 'work',
    startDate: '2022-08-01',
    endDate: '2022-12-01',
    description: {
      en: 'Kampus Merdeka Certified Independent Study (SIB) intensive engineering program focused on production React web architecture.',
      id: 'Program Studi Independen Bersertifikat (SIB) Kampus Merdeka intensif dengan fokus arsitektur aplikasi web React siap produksi.',
    },
    achievements: {
      en: [
        'Completed the SIB Kampus Merdeka intensive engineering program, shipping responsive React web applications verified through strict industry code reviews.',
        'Earned the advanced Becoming a Front-End Web Developer Expert certification validating production frontend architecture and accessibility standards.',
      ],
      id: [
        'Menyelesaikan program intensif SIB Kampus Merdeka dengan merilis aplikasi web React responsif yang lolos code review ketat berstandar industri.',
        'Meraih sertifikasi lanjutan Menjadi Front-End Web Developer Expert yang memvalidasi arsitektur frontend produksi dan standar aksesibilitas.',
      ],
    },
    technologies: ['React.js', 'Node.js', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'sanbercode',
    position: { en: 'ReactJS Frontend Developer', id: 'ReactJS Frontend Developer' },
    company: { en: 'SanberCode', id: 'SanberCode' },
    location: 'Indonesia',
    type: 'bootcamp',
    startDate: '2021-06-01',
    endDate: '2021-07-01',
    description: {
      en: 'Intensive 2-month ReactJS bootcamp with a structured curriculum.',
      id: 'Bootcamp intensif ReactJS selama 2 bulan dengan kurikulum terstruktur.',
    },
    achievements: {
      en: [
        'Completed an intensive 2-month ReactJS bootcamp covering components, state, props, hooks, routing, and API integration.',
        'Built a React mini-project as part of the final evaluation.',
      ],
      id: [
        'Menyelesaikan bootcamp intensif ReactJS selama 2 bulan mencakup komponen, state, props, hooks, routing, dan integrasi API.',
        'Membangun mini-project React sebagai bagian dari evaluasi akhir.',
      ],
    },
    technologies: ['React.js', 'JavaScript', 'HTML', 'CSS'],
  },
];
