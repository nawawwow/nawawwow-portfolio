export type Locale = 'id' | 'en';
export type LocalizedText = { en: string; id: string };

export const DEFAULT_LOCALE: Locale = 'en';
export const LOCALE_COOKIE = 'portfolio-locale';

export function isLocale(value: unknown): value is Locale {
  return value === 'en' || value === 'id';
}

export function resolveLocale(value: unknown): Locale {
  return isLocale(value) ? value : DEFAULT_LOCALE;
}

export function getText<T>(value: { en: T; id: T }, locale: Locale): T {
  return value[locale];
}

export const translations = {
  nav: {
    home: { en: 'Home', id: 'Beranda' },
    work: { en: 'Work', id: 'Karya' },
    services: { en: 'Services', id: 'Layanan' },
    about: { en: 'About', id: 'Tentang' },
    skills: { en: 'Skills', id: 'Keahlian' },
    experience: { en: 'Experience', id: 'Pengalaman' },
    projects: { en: 'Projects', id: 'Proyek' },
    education: { en: 'Education', id: 'Pendidikan' },
    blog: { en: 'Blog', id: 'Blog' },
    contact: { en: 'Contact', id: 'Kontak' },
    resume: { en: 'Resume', id: 'CV' },
    startProject: { en: 'Start a Project', id: 'Diskusi Proyek' },
  },
  hero: {
    availability: {
      en: 'Available for new projects · Jakarta (WIB / GMT+7)',
      id: 'Tersedia untuk proyek baru · Jakarta (WIB)',
    },
    headline: {
      en: 'I engineer fast full-stack web apps & real-time systems that actually ship.',
      id: 'Saya membangun aplikasi web full-stack & sistem real-time yang cepat dan siap produksi.',
    },
    subheadline: {
      en: 'Ahmad Nawawi — Full-Stack & AI Engineer (Next.js, React, TypeScript, Node.js, Electron & Gemini AI). From sub-16ms 60 FPS aviation dashboards to live SaaS products and civic-tech tooling, I take complex products from architecture to production.',
      id: 'Ahmad Nawawi — Full-Stack & AI Engineer (Next.js, React, TypeScript, Node.js, Electron & Gemini AI). Dari dashboard aviasi 60 FPS (<16ms) hingga produk SaaS dan civic-tech, saya menangani produk Anda tuntas dari arsitektur hingga rilis.',
    },
    startProject: { en: 'Start a Project', id: 'Diskusi Proyek' },
    viewWork: { en: 'View Case Studies', id: 'Lihat Studi Kasus' },
    downloadCV: { en: 'Download CV', id: 'Unduh CV' },
    copyEmail: { en: 'Copy email', id: 'Salin email' },
    copied: { en: 'Copied!', id: 'Tersalin!' },
    showcaseLabel: { en: 'Interactive Product Showcase', id: 'Pratinjau Produk Interaktif' },
    viewCaseStudy: { en: 'Read case study', id: 'Baca studi kasus' },
  },
  credibility: {
    ariaLabel: { en: 'Key engineering credentials', id: 'Bukti rekayasa utama' },
  },
  about: {
    title: { en: 'About & Credentials', id: 'Tentang & Kredensial' },
    subtitle: {
      en: 'Engineering background, leadership track record, education, and verified certifications.',
      id: 'Latar belakang rekayasa, rekam jejak kepemimpinan, pendidikan, dan sertifikasi terverifikasi.',
    },
    hello: { en: "Hello, I'm", id: 'Halo, saya' },
    myStory: { en: 'My Story', id: 'Perjalanan Saya' },
    storySubtitle: {
      en: 'How curiosity about software evolved into end-to-end systems engineering.',
      id: 'Bagaimana rasa ingin tahu tentang software berkembang menjadi rekayasa sistem end-to-end.',
    },
    quickInfo: { en: 'Profile Details', id: 'Detail Profil' },
    name: { en: 'Name', id: 'Nama' },
    role: { en: 'Focus', id: 'Fokus' },
    location: { en: 'Location', id: 'Lokasi' },
    languages: { en: 'Languages', id: 'Bahasa' },
    resumeTitle: { en: 'Curriculum Vitae (PDF)', id: 'Curriculum Vitae (PDF)' },
    resumeSubtitle: {
      en: 'Need a formal copy for hiring teams or procurement? Download either version below.',
      id: 'Butuh salinan formal untuk tim rekrutmen atau vendor? Unduh versi pilihan Anda di bawah.',
    },
    downloadModernCV: { en: 'AksaraCV ATS 1-Page (PDF)', id: 'CV AksaraCV ATS 1 Hal. (PDF)' },
    downloadHarvardCV: { en: 'AksaraCV ATS 2-Page (PDF)', id: 'CV AksaraCV ATS 2 Hal. (PDF)' },
    stats: {
      followers: { en: 'LinkedIn Followers', id: 'Pengikut LinkedIn' },
      connections: { en: 'Connections', id: 'Koneksi' },
      certifications: { en: 'Certifications', id: 'Sertifikasi' },
      years: { en: 'Years Coding', id: 'Tahun Ngoding' },
      projects: { en: 'Projects', id: 'Proyek' },
      community: { en: 'Community Members', id: 'Anggota Komunitas' },
    },
  },
  services: {
    eyebrow: { en: 'Services & Process', id: 'Layanan & Cara Kerja' },
    title: { en: 'What I Can Build For You', id: 'Solusi yang Bisa Saya Bangun' },
    subtitle: {
      en: 'Focused engineering engagements tailored for startup founders, product teams, and B2B operations.',
      id: 'Layanan rekayasa terfokus yang dirancang untuk startup founder, tim produk, dan operasional B2B.',
    },
    deliverables: { en: 'Included Deliverables', id: 'Yang Anda Dapatkan' },
    discussScope: { en: 'Discuss this scope', id: 'Diskusikan paket ini' },
    processTitle: { en: 'How We Work Together', id: 'Alur Kerja Sama' },
    processSubtitle: {
      en: 'Clear milestones, weekly staging demos, and zero communication guesswork.',
      id: 'Milestone jelas, demo staging mingguan, dan komunikasi transparan tanpa tebak-tebakan.',
    },
  },
  skills: {
    eyebrow: { en: 'Technical Stack', id: 'Stack Teknologi' },
    title: { en: 'Production Stack & Tooling', id: 'Stack Produksi & Tooling' },
    subtitle: {
      en: 'Core technologies I use to architect, ship, and scale real products—no arbitrary percentage bars.',
      id: 'Teknologi inti yang saya gunakan untuk merancang, merilis, dan men-scaling produk nyata.',
    },
    all: { en: 'All', id: 'Semua' },
    yearsExp: { en: 'years', id: 'tahun' },
    yearExp: { en: 'year', id: 'tahun' },
    experience: { en: 'of experience', id: 'pengalaman' },
    levels: {
      expert: { en: 'expert', id: 'ahli' },
      advanced: { en: 'advanced', id: 'mahir' },
      intermediate: { en: 'intermediate', id: 'menengah' },
      beginner: { en: 'beginner', id: 'pemula' },
    },
  },
  experience: {
    eyebrow: { en: 'Track Record', id: 'Rekam Jejak' },
    title: { en: 'Engineering Experience', id: 'Pengalaman Engineering' },
    fullTitle: { en: 'Experience & Leadership', id: 'Pengalaman & Kepemimpinan' },
    subtitle: {
      en: 'Proven solo and cross-functional delivery across real-time simulation, web apps, and cloud platforms.',
      id: 'Rekam jejak pengiriman mandiri dan lintas fungsi di sistem simulasi real-time, aplikasi web, dan cloud.',
    },
    present: { en: 'Present', id: 'Sekarang' },
    achievements: { en: 'Key Impact', id: 'Dampak Utama' },
    viewFullBackground: {
      en: 'View full background, leadership & 16 certifications',
      id: 'Lihat latar belakang lengkap, organisasi & 16 sertifikasi',
    },
    types: {
      work: { en: 'Engineering', id: 'Engineering' },
      organization: { en: 'Leadership', id: 'Kepemimpinan' },
      bootcamp: { en: 'Cohort', id: 'Cohort' },
    },
  },
  projects: {
    eyebrow: { en: 'Selected Work', id: 'Karya Pilihan' },
    title: { en: 'Case Studies & Shipped Systems', id: 'Studi Kasus & Sistem Teruji' },
    allTitle: { en: 'All Projects', id: 'Semua Proyek' },
    subtitle: {
      en: 'Real engineering challenges, architectural trade-offs, and measurable outcomes.',
      id: 'Tantangan rekayasa nyata, keputusan arsitektur, dan dampak yang terukur.',
    },
    viewAll: { en: 'View All 7 Projects', id: 'Lihat Semua 7 Proyek' },
    wipBadge: { en: 'WIP', id: 'WIP' },
    viewCode: { en: 'Code', id: 'Kode' },
    viewLive: { en: 'Live', id: 'Live' },
    viewDetails: { en: 'Read Case Study', id: 'Baca Studi Kasus' },
    challenge: { en: '01. Challenge & Stakes', id: '01. Tantangan & Masalah' },
    architecture: { en: '02. Architecture & Decisions', id: '02. Arsitektur & Keputusan Teknis' },
    outcome: { en: '03. Measurable Impact', id: '03. Dampak Terukur' },
    similarCtaTitle: {
      en: 'Planning a similar product or real-time system?',
      id: 'Berencana membangun produk atau sistem real-time serupa?',
    },
    similarCtaSubtitle: {
      en: 'Share your goals and constraints—I will reply within 24 hours with an initial technical perspective.',
      id: 'Bagikan target dan kendala Anda—saya akan membalas dalam 24 jam dengan gambaran teknis awal.',
    },
    categories: {
      all: { en: 'All', id: 'Semua' },
      web: { en: 'Web & SaaS', id: 'Web & SaaS' },
      cloud: { en: 'Cloud & AI', id: 'Cloud & AI' },
      sim: { en: 'Simulation', id: 'Simulasi' },
      game: { en: 'Infrastructure', id: 'Infrastruktur' },
      tool: { en: 'Tooling', id: 'Tooling' },
    },
  },
  education: {
    eyebrow: { en: 'Education', id: 'Pendidikan' },
    title: { en: 'Academic Background', id: 'Latar Belakang Akademik' },
    subtitle: {
      en: 'Formal foundation in computer science and software engineering.',
      id: 'Fondasi formal di bidang ilmu komputer dan rekayasa perangkat lunak.',
    },
    activities: { en: 'Activities & Leadership', id: 'Kegiatan & Kepemimpinan' },
    gpa: { en: 'GPA', id: 'IPK' },
  },
  certifications: {
    eyebrow: { en: 'Credentials', id: 'Sertifikasi' },
    title: { en: 'Licenses & Certifications', id: 'Lisensi & Sertifikasi' },
    subtitle: {
      en: 'Verified technical completions across C++, Cloud Computing, Python, and Web Engineering.',
      id: 'Sertifikasi teknis terverifikasi di bidang C++, Cloud Computing, Python, dan Web Engineering.',
    },
    all: { en: 'All', id: 'Semua' },
    issued: { en: 'Issued', id: 'Diterbitkan' },
    expires: { en: 'Expires', id: 'Berlaku hingga' },
    credential: { en: 'Credential ID', id: 'ID Kredensial' },
    seeCredential: { en: 'See credential', id: 'Lihat kredensial' },
  },
  blog: {
    eyebrow: { en: 'Writing', id: 'Tulisan' },
    title: { en: 'Latest Articles', id: 'Artikel Terbaru' },
    allTitle: { en: 'Engineering Notes & Blog', id: 'Catatan Engineering & Blog' },
    subtitle: {
      en: 'Reflections and practical notes on software engineering, cloud, and career growth.',
      id: 'Refleksi dan catatan praktis seputar rekayasa perangkat lunak, cloud, dan karier.',
    },
    readMore: { en: 'Read more', id: 'Baca selengkapnya' },
    readArticle: { en: 'Read article', id: 'Baca artikel' },
    minRead: { en: 'min read', id: 'menit baca' },
    viewAll: { en: 'View all posts', id: 'Lihat semua artikel' },
    publishedOn: { en: 'Published on', id: 'Diterbitkan pada' },
    backToBlog: { en: 'Back to all posts', id: 'Kembali ke semua artikel' },
    originallyPublished: {
      en: 'Originally published on LinkedIn Pulse',
      id: 'Awalnya diterbitkan di LinkedIn Pulse',
    },
    readLinkedIn: { en: 'Read on LinkedIn', id: 'Baca di LinkedIn' },
  },
  contact: {
    eyebrow: { en: 'Start a Project', id: 'Mulai Proyek' },
    title: { en: "Let's Build Something Together", id: 'Mari Bangun Proyek Anda Bersama' },
    subtitle: {
      en: 'Send a quick brief directly via WhatsApp or email—no back-and-forth friction. I typically reply within 24 hours.',
      id: 'Kirim ringkasan proyek langsung lewat WhatsApp atau email tanpa ribet. Saya biasanya membalas dalam 24 jam.',
    },
    quickChannels: { en: 'Instant Channels', id: 'Kontak Cepat' },
    whatsappTitle: { en: 'Chat on WhatsApp', id: 'Chat via WhatsApp' },
    whatsappSubtitle: {
      en: 'Fastest way to discuss scope, timeline & ideas (WIB / GMT+7)',
      id: 'Cara tercepat diskusi scope, jadwal & ide proyek (WIB)',
    },
    whatsappAction: { en: 'Open WhatsApp', id: 'Buka WhatsApp' },
    copyEmailTitle: { en: 'Direct Email', id: 'Email Langsung' },
    copyEmailSubtitle: {
      en: 'Click once to copy address—no broken mail app popup',
      id: 'Sekali klik untuk salin alamat email tanpa popup error',
    },
    copyAction: { en: 'Copy', id: 'Salin' },
    copiedAction: { en: 'Copied!', id: 'Tersalin!' },
    calTitle: { en: 'Book a 15-Min Discovery Call', id: 'Jadwalkan Discovery Call 15 Menit' },
    calSubtitle: {
      en: 'Pick a slot directly on my calendar (WIB / GMT+7)',
      id: 'Pilih jadwal langsung di kalender saya (WIB)',
    },
    calAction: { en: 'Schedule Call', id: 'Pilih Jadwal' },
    slaBadge: {
      en: 'Usually replies within <24 hours · Jakarta, Indonesia (WIB / GMT+7)',
      id: 'Respon biasanya <24 jam · Jakarta, Indonesia (WIB)',
    },
    formTitle: { en: 'Quick Project Brief', id: 'Ringkasan Proyek Singkat' },
    step1Name: { en: "01 · What's your name?", id: '01 · Siapa nama Anda?' },
    step1Org: { en: 'Company / Startup (Optional)', id: 'Perusahaan / Startup (Opsional)' },
    step2Contact: {
      en: '02 · Email or WhatsApp number',
      id: '02 · Email atau nomor WhatsApp Anda',
    },
    step3Service: { en: '03 · What are we building?', id: '03 · Proyek apa yang ingin dibangun?' },
    step3Timeline: { en: 'Target timeline', id: 'Target waktu pengerjaan' },
    step4Message: {
      en: '04 · Tell me about your project',
      id: '04 · Ceritakan kebutuhan proyek Anda',
    },
    namePlaceholder: { en: 'e.g. Budi Santoso', id: 'mis. Budi Santoso' },
    orgPlaceholder: { en: 'e.g. Acme Startup', id: 'mis. PT Contoh Digital' },
    contactPlaceholder: {
      en: 'you@company.com or +62 812...',
      id: 'anda@perusahaan.com atau 0812...',
    },
    messagePlaceholder: {
      en: 'Share your main goal, key features, or technical bottleneck...',
      id: 'Ceritakan tujuan utama, fitur kunci, atau kendala teknis yang ingin diselesaikan...',
    },
    services: {
      'web-mvp': { en: 'Web App / SaaS MVP', id: 'Web App / SaaS MVP' },
      'realtime-desktop': { en: 'Real-Time / Desktop App', id: 'Dashboard Real-Time / Desktop' },
      'audit-cloud': { en: 'Audit / API / Cloud', id: 'Audit / API / Cloud' },
      other: { en: 'Other', id: 'Lainnya' },
    },
    timelines: {
      'under-1-month': { en: '< 1 month', id: '< 1 bulan' },
      '1-3-months': { en: '1–3 months', id: '1–3 bulan' },
      flexible: { en: 'Flexible', id: 'Fleksibel' },
    },
    sendWhatsApp: { en: 'Send Brief via WhatsApp', id: 'Kirim Brief via WhatsApp' },
    sendEmailDraft: { en: 'Open Email Draft', id: 'Buka Draf Email' },
    copyBrief: { en: 'Copy Brief', id: 'Salin Brief' },
    briefSentWhatsApp: {
      en: 'WhatsApp opened with your formatted project brief. You can review and hit send there.',
      id: 'WhatsApp telah terbuka dengan ringkasan proyek terformat. Anda bisa tinjau lalu klik kirim.',
    },
    briefOpenedEmail: {
      en: 'Email draft opened with your formatted project brief.',
      id: 'Draf email telah terbuka dengan ringkasan proyek Anda.',
    },
    briefCopied: {
      en: 'Formatted brief copied to clipboard—paste it anywhere.',
      id: 'Ringkasan proyek tersalin ke clipboard—siap ditempel di mana saja.',
    },
    validation: {
      name: {
        en: 'Please enter at least 2 characters',
        id: 'Masukkan nama minimal 2 karakter',
      },
      contactInfo: {
        en: 'Please enter a valid email or WhatsApp number',
        id: 'Masukkan email atau nomor WhatsApp yang valid',
      },
      message: {
        en: 'Please describe your project in at least 10 characters',
        id: 'Ceritakan kebutuhan proyek minimal 10 karakter',
      },
    },
    info: {
      social: { en: 'Also find me on', id: 'Temukan saya juga di' },
    },
  },
  theme: {
    toggle: { en: 'Toggle theme', id: 'Ganti tema' },
    light: { en: 'Switch to light mode', id: 'Ganti ke mode terang' },
    dark: { en: 'Switch to dark mode', id: 'Ganti ke mode gelap' },
  },
  footer: {
    quickLinks: { en: 'Navigation', id: 'Navigasi' },
    getInTouch: { en: 'Direct Contact', id: 'Kontak Langsung' },
    building: {
      en: 'Engineering fast full-stack web apps & real-time systems.',
      id: 'Membangun aplikasi web full-stack & sistem real-time yang cepat.',
    },
    basedIn: { en: 'based in', id: 'berbasis di' },
    builtWith: { en: 'Built with Next.js & TypeScript', id: 'Dibuat dengan Next.js & TypeScript' },
    allRights: { en: 'All rights reserved.', id: 'Hak cipta dilindungi.' },
    backToTop: { en: 'Back to top', id: 'Kembali ke atas' },
  },
  common: {
    backHome: { en: 'Back to home', id: 'Kembali ke beranda' },
    backToProjects: { en: 'Back to projects', id: 'Kembali ke proyek' },
    aboutProject: { en: 'Overview', id: 'Ringkasan' },
    highlights: { en: 'Key Highlights', id: 'Sorotan Utama' },
    viewCode: { en: 'View Code', id: 'Lihat Kode' },
    viewLive: { en: 'View Live', id: 'Lihat Live' },
    techStack: { en: 'Tech Stack', id: 'Teknologi' },
    category: { en: 'Category', id: 'Kategori' },
    role: { en: 'Role', id: 'Peran' },
    pageNotFound: { en: 'Page Not Found', id: 'Halaman Tidak Ditemukan' },
    pageNotFoundDescription: {
      en: "Sorry, the page you're looking for doesn't exist or has been moved.",
      id: 'Maaf, halaman yang Anda cari tidak ada atau telah dipindahkan.',
    },
    goBack: { en: 'Go back', id: 'Kembali' },
    learnMore: { en: 'Learn more', id: 'Pelajari lebih lanjut' },
    viewMore: { en: 'View more', id: 'Lihat lebih banyak' },
    featured: { en: 'Case Study', id: 'Studi Kasus' },
    loading: { en: 'Loading...', id: 'Memuat...' },
    code: { en: 'Code', id: 'Kode' },
    live: { en: 'Live', id: 'Live' },
  },
} as const;

export function translate(path: string, locale: Locale): string {
  const value = path.split('.').reduce<unknown>((current, key) => {
    if (current && typeof current === 'object' && key in current) {
      return (current as Record<string, unknown>)[key];
    }
    return undefined;
  }, translations);

  if (value && typeof value === 'object' && 'en' in value && 'id' in value) {
    const localized = value as LocalizedText;
    return localized[locale];
  }

  return path;
}

export type Translation = typeof translations;
