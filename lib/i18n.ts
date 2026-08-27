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
    about: { en: 'About', id: 'Tentang' },
    skills: { en: 'Skills', id: 'Keahlian' },
    experience: { en: 'Experience', id: 'Pengalaman' },
    projects: { en: 'Projects', id: 'Proyek' },
    education: { en: 'Education', id: 'Pendidikan' },
    blog: { en: 'Blog', id: 'Blog' },
    contact: { en: 'Contact', id: 'Kontak' },
    resume: { en: 'Resume', id: 'CV' },
  },
  hero: {
    greeting: { en: "Hi, I'm", id: 'Halo, saya' },
    available: { en: 'Available for new opportunities', id: 'Tersedia untuk peluang baru' },
    viewProjects: { en: 'View Projects', id: 'Lihat Proyek' },
    downloadCV: { en: 'Download CV', id: 'Unduh CV' },
    findMeOn: { en: 'Find me on:', id: 'Temukan saya di:' },
    scrollDown: { en: 'Scroll Down', id: 'Gulir ke Bawah' },
    profileConsole: { en: 'Profile Console', id: 'Konsol Profil' },
    engineerSnapshot: { en: 'Engineer Snapshot', id: 'Ringkasan Engineer' },
    active: { en: 'Active', id: 'Aktif' },
    simulatorRAndD: { en: 'Simulator R&D', id: 'R&D Simulator' },
    cloud: { en: 'Cloud', id: 'Cloud' },
    frontend: { en: 'Frontend', id: 'Frontend' },
    graduate: { en: 'Graduate', id: 'Lulusan' },
  },
  about: {
    title: { en: 'About Me', id: 'Tentang Saya' },
    subtitle: {
      en: 'A passionate developer focused on building meaningful solutions.',
      id: 'Developer passionate yang fokus membangun solusi bermakna.',
    },
    hello: { en: "Hello! I'm", id: 'Halo! Saya' },
    myStory: { en: 'My Story', id: 'Cerita Saya' },
    storySubtitle: {
      en: 'The full version of my journey in tech.',
      id: 'Versi lengkap perjalanan saya di dunia teknologi.',
    },
    quickInfo: { en: 'Quick Info', id: 'Info Singkat' },
    name: { en: 'Name', id: 'Nama' },
    role: { en: 'Role', id: 'Peran' },
    location: { en: 'Location', id: 'Lokasi' },
    languages: { en: 'Languages', id: 'Bahasa' },
    stats: {
      followers: { en: 'LinkedIn Followers', id: 'Pengikut LinkedIn' },
      connections: { en: 'Connections', id: 'Koneksi' },
      certifications: { en: 'Certifications', id: 'Sertifikasi' },
      years: { en: 'Years Coding', id: 'Tahun Ngoding' },
      projects: { en: 'Projects', id: 'Proyek' },
      community: { en: 'Community Members', id: 'Anggota Komunitas' },
    },
  },
  skills: {
    title: { en: 'Skills & Expertise', id: 'Keahlian & Kompetensi' },
    subtitle: {
      en: 'Technologies, methodologies, and interpersonal skills I bring to every project.',
      id: 'Teknologi, metodologi, dan interpersonal skill yang saya bawa untuk setiap proyek.',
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
    title: { en: 'Work Experience', id: 'Pengalaman Kerja' },
    subtitle: {
      en: 'A timeline of my professional journey and contributions.',
      id: 'Timeline perjalanan profesional dan kontribusi saya.',
    },
    present: { en: 'Present', id: 'Sekarang' },
    achievements: { en: 'Key Achievements', id: 'Pencapaian Utama' },
    types: {
      work: { en: 'work', id: 'kerja' },
      organization: { en: 'organization', id: 'organisasi' },
      bootcamp: { en: 'bootcamp', id: 'bootcamp' },
    },
  },
  projects: {
    title: { en: 'Featured Projects', id: 'Proyek Unggulan' },
    allTitle: { en: 'All Projects', id: 'Semua Proyek' },
    subtitle: {
      en: 'A selection of my recent work and side projects.',
      id: 'Pilihan karya terbaru dan proyek sampingan saya.',
    },
    viewAll: { en: 'View All Projects', id: 'Lihat Semua Proyek' },
    viewCode: { en: 'Code', id: 'Kode' },
    viewLive: { en: 'Live', id: 'Live' },
    viewDetails: { en: 'Details', id: 'Detail' },
    categories: {
      all: { en: 'All', id: 'Semua' },
      web: { en: 'Web', id: 'Web' },
      cloud: { en: 'Cloud', id: 'Cloud' },
      sim: { en: 'Simulation', id: 'Simulasi' },
      game: { en: 'Game', id: 'Game' },
      tool: { en: 'Tool', id: 'Tool' },
    },
  },
  education: {
    title: { en: 'Education', id: 'Pendidikan' },
    subtitle: {
      en: 'My academic background and formal education.',
      id: 'Latar belakang akademik dan pendidikan formal saya.',
    },
    activities: { en: 'Activities & Societies', id: 'Kegiatan & Organisasi' },
    gpa: { en: 'GPA', id: 'IPK' },
  },
  certifications: {
    title: { en: 'Certifications', id: 'Sertifikasi' },
    subtitle: {
      en: 'Professional certifications and online course completions.',
      id: 'Sertifikasi profesional dan penyelesaian kursus online.',
    },
    all: { en: 'All', id: 'Semua' },
    issued: { en: 'Issued', id: 'Diterbitkan' },
    expires: { en: 'Expires', id: 'Berlaku hingga' },
    credential: { en: 'Credential ID', id: 'ID Kredensial' },
    seeCredential: { en: 'See credential', id: 'Lihat kredensial' },
  },
  blog: {
    title: { en: 'Latest Articles', id: 'Artikel Terbaru' },
    allTitle: { en: 'Blog', id: 'Blog' },
    subtitle: {
      en: 'Thoughts, tutorials, and reflections on tech and life.',
      id: 'Pikiran, tutorial, dan refleksi tentang teknologi dan kehidupan.',
    },
    readMore: { en: 'Read more', id: 'Baca selengkapnya' },
    readArticle: { en: 'Read article', id: 'Baca artikel' },
    minRead: { en: 'min read', id: 'menit baca' },
    viewAll: { en: 'View all posts', id: 'Lihat semua postingan' },
    publishedOn: { en: 'Published on', id: 'Diterbitkan pada' },
    backToBlog: { en: 'Back to all posts', id: 'Kembali ke semua postingan' },
    originallyPublished: {
      en: 'Originally published on LinkedIn Pulse',
      id: 'Awalnya diterbitkan di LinkedIn Pulse',
    },
    readLinkedIn: { en: 'Read on LinkedIn', id: 'Baca di LinkedIn' },
  },
  contact: {
    title: { en: "Let's Connect", id: 'Ayo Terhubung' },
    subtitle: {
      en: "Have a project in mind or just want to chat? I'd love to hear from you.",
      id: 'Punya proyek di pikiran atau hanya ingin ngobrol? Saya ingin sekali mendengar dari Anda.',
    },
    directTitle: { en: 'Prefer email?', id: 'Lebih suka email?' },
    directDescription: {
      en: 'Use the button below to open your email client and send me a message directly.',
      id: 'Gunakan tombol di bawah untuk membuka aplikasi email dan mengirim pesan secara langsung.',
    },
    emailMe: { en: 'Email me', id: 'Kirim email' },
    intro: {
      en: "Whether you have a question, a project idea, or just want to say hi — my inbox is always open. I'll do my best to get back to you!",
      id: 'Baik Anda memiliki pertanyaan, ide proyek, atau hanya ingin menyapa — kotak masuk saya selalu terbuka. Saya akan berusaha membalasnya!',
    },
    yourName: { en: 'Your Name', id: 'Nama Anda' },
    yourEmail: { en: 'Your Email', id: 'Email Anda' },
    subject: { en: 'Subject', id: 'Subjek' },
    yourMessage: { en: 'Your Message', id: 'Pesan Anda' },
    namePlaceholder: { en: 'John Doe', id: 'Budi Santoso' },
    emailPlaceholder: { en: 'you@example.com', id: 'anda@contoh.com' },
    subjectPlaceholder: { en: 'Project collaboration', id: 'Kolaborasi proyek' },
    messagePlaceholder: {
      en: "Hi Ahmad, I'd like to discuss...",
      id: 'Halo Ahmad, saya ingin berdiskusi...',
    },
    emailOpened: {
      en: 'Your email client should open with the message draft. Review it, then choose when to send it.',
      id: 'Aplikasi email Anda akan terbuka dengan draf pesan. Tinjau, lalu pilih kapan ingin mengirimkannya.',
    },
    validation: {
      name: {
        en: 'Name must be at least 2 characters',
        id: 'Nama harus terdiri dari minimal 2 karakter',
      },
      email: { en: 'Please enter a valid email', id: 'Masukkan email yang valid' },
      subject: {
        en: 'Subject must be at least 5 characters',
        id: 'Subjek harus terdiri dari minimal 5 karakter',
      },
      message: {
        en: 'Message must be at least 10 characters',
        id: 'Pesan harus terdiri dari minimal 10 karakter',
      },
    },
    emailNote: {
      en: 'Your message stays in your email client until you choose to send it.',
      id: 'Pesan Anda tetap berada di aplikasi email sampai Anda memilih untuk mengirimkannya.',
    },
    info: {
      email: { en: 'Email', id: 'Email' },
      phone: { en: 'Phone', id: 'Telepon' },
      location: { en: 'Location', id: 'Lokasi' },
      social: { en: 'Follow me', id: 'Ikuti saya' },
    },
  },
  theme: {
    toggle: { en: 'Toggle theme', id: 'Ganti tema' },
    light: { en: 'Switch to light mode', id: 'Ganti ke mode terang' },
    dark: { en: 'Switch to dark mode', id: 'Ganti ke mode gelap' },
  },
  footer: {
    quickLinks: { en: 'Quick Links', id: 'Tautan Cepat' },
    getInTouch: { en: 'Get in Touch', id: 'Hubungi Saya' },
    building: {
      en: 'Building meaningful digital experiences.',
      id: 'Membangun pengalaman digital yang bermakna.',
    },
    basedIn: { en: 'based in', id: 'berbasis di' },
    builtWith: { en: 'Built with Next.js &', id: 'Dibuat dengan Next.js &' },
    allRights: { en: 'All rights reserved.', id: 'Hak cipta dilindungi.' },
    backToTop: { en: 'Back to top', id: 'Kembali ke atas' },
  },
  common: {
    backHome: { en: 'Back to home', id: 'Kembali ke beranda' },
    backToProjects: { en: 'Back to projects', id: 'Kembali ke proyek' },
    aboutProject: { en: 'About the Project', id: 'Tentang Proyek' },
    highlights: { en: 'Highlights', id: 'Sorotan' },
    viewCode: { en: 'View Code', id: 'Lihat Kode' },
    viewLive: { en: 'View Live', id: 'Lihat Live' },
    techStack: { en: 'Tech Stack', id: 'Teknologi' },
    category: { en: 'Category', id: 'Kategori' },
    pageNotFound: { en: 'Page Not Found', id: 'Halaman Tidak Ditemukan' },
    pageNotFoundDescription: {
      en: "Sorry, the page you're looking for doesn't exist or has been moved. Let's get you back on track.",
      id: 'Maaf, halaman yang Anda cari tidak ada atau telah dipindahkan. Mari kembali ke halaman utama.',
    },
    goBack: { en: 'Go back', id: 'Kembali' },
    learnMore: { en: 'Learn more', id: 'Pelajari lebih lanjut' },
    viewMore: { en: 'View more', id: 'Lihat lebih banyak' },
    featured: { en: 'Featured', id: 'Unggulan' },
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
