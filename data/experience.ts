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
    position: { en: 'Simulator Developer', id: 'Simulator Developer' },
    company: { en: 'PT. Falah Inovasi Teknologi', id: 'PT. Falah Inovasi Teknologi' },
    location: 'Jakarta Selatan, Indonesia',
    type: 'work',
    startDate: '2024-10-01',
    endDate: 'present',
    url: 'https://www.linkedin.com/company/pt-falah-inovasi-teknologi',
    description: {
      en: 'R&D Engineering on aviation and military simulation systems, building prototypes that bridge low-level simulator engines with modern user interfaces.',
      id: 'R&D Engineering untuk sistem simulasi penerbangan dan militer, membangun prototype yang menghubungkan low-level simulator engine dengan antarmuka pengguna modern.',
    },
    achievements: {
      en: [
        'Research & Development (R&D) for advanced aviation and military simulation systems as part of a dynamic engineering team.',
        'Focus on exploring software capabilities, bridging low-level simulator engines with modern user interfaces for upcoming commercial projects.',
        'Aviation Simulation R&D (X-Plane 12): Independently researched and navigated the SDK to build functional prototypes.',
        'Built functional prototypes that became the foundation for the next commercial products.',
        'Worked with C++ and Lua for scripting and simulator modification.',
      ],
      id: [
        'Research & Development (R&D) untuk sistem simulasi penerbangan dan militer tingkat lanjut sebagai bagian dari engineering team yang dinamis.',
        'Fokus pada eksplorasi kapabilitas software, menghubungkan low-level simulator engine dengan antarmuka pengguna modern untuk proyek komersial.',
        'Aviation Simulation R&D (X-Plane 12): Secara independen meneliti dan menavigasi SDK untuk membangun prototype fungsional.',
        'Membangun functional prototypes yang menjadi pondasi produk komersial berikutnya.',
        'Bekerja dengan C++ dan Lua untuk scripting dan modifikasi simulator.',
      ],
    },
    technologies: ['C++', 'Lua', 'X-Plane 12 SDK', 'Aviation Simulation', 'R&D'],
  },
  {
    id: 'komunitas-wibu-tup',
    position: { en: 'Founder & Chairman', id: 'Pendiri & Ketua Umum' },
    company: {
      en: 'Komunitas Wibu Telkom University Purwokerto',
      id: 'Komunitas Wibu Telkom University Purwokerto',
    },
    location: 'Purwokerto, Indonesia',
    type: 'organization',
    startDate: '2023-07-01',
    endDate: '2024-10-01',
    description: {
      en: 'Founded and led a Japanese pop-culture & student development community from scratch, scaling it to 211 official registered members.',
      id: 'Mendirikan dan memimpin komunitas Japanese pop-culture & pengembangan mahasiswa dari nol, men-scaling hingga 211 anggota terdaftar resmi.',
    },
    achievements: {
      en: [
        'Founded the community from scratch, providing an inclusive platform for creative expression, networking, and soft skills advancement.',
        'Successfully scaled the community to 211 official registered members through consistent engagement programs.',
        'Spearheaded the formal proposal, established the executive committee structure, and drafted AD/ART.',
        'Organized Community Gatherings, Meetups, Seminars, and partnerships with SEES Anime Club, Akita Japan Fest, Senshi Matsuri, and other communities.',
        'Built strategic partnerships with various event organizers and cross-campus communities.',
      ],
      id: [
        'Mendirikan komunitas dari nol, menyediakan platform inklusif untuk ekspresi kreatif, networking, dan pengembangan soft skills.',
        'Berhasil men-scaling komunitas hingga 211 anggota terdaftar resmi melalui program-program engagement yang konsisten.',
        'Mempelopori proposal formal, membentuk struktur kepengurusan, dan menyusun AD/ART.',
        'Menyelenggarakan Community Gathering, Meetup, Seminar, dan partnership dengan SEES Anime Club, Akita Japan Fest, Senshi Matsuri, dan komunitas lainnya.',
        'Membangun relasi strategis dengan berbagai event organizer dan komunitas lintas kampus.',
      ],
    },
    technologies: ['Leadership', 'Community Management', 'Event Management', 'Partnerships'],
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
      en: 'Selected as a Cloud Computing student in a competitive Google-led tech academy. Graduated with Distinction (Top Graduate) and led a 6-member capstone team.',
      id: 'Terpilih sebagai mahasiswa Cloud Computing di akademi teknologi Google yang kompetitif. Lulus dengan Distinction (Top Graduate) dan memimpin tim capstone 6 orang.',
    },
    achievements: {
      en: [
        'Graduated with Distinction (Top Graduate) from a highly competitive Google-led tech academy.',
        'Capstone Team Lead for FeedPicker — an AI-integrated feedback tool for SME empowerment, leading 6 members across ML, Mobile, and Cloud Computing.',
        'Initiated the capstone team formation and independently recruited 5 members.',
        'Implemented Google Cloud Platform (Virtual Machines, Cloud Run, Networking, Storage) for the backend application.',
        'Developed soft skills: Growth Mindset, Time Management, Critical Thinking, Problem Solving, Adaptability, Project Management, and Communication.',
      ],
      id: [
        'Lulus dengan Distinction (Top Graduate) dari akademi teknologi Google yang sangat kompetitif.',
        'Capstone Team Lead untuk FeedPicker — AI-integrated feedback tool untuk pemberdayaan UMKM, memimpin 6 anggota lintas ML, Mobile, dan Cloud Computing.',
        'Inisiatif pembentukan tim capstone dan melakukan rekrutmen 5 anggota secara mandiri.',
        'Implementasi Google Cloud Platform (Virtual Machines, Cloud Run, Networking, Storage) untuk backend aplikasi.',
        'Mengembangkan soft skills: Growth Mindset, Time Management, Critical Thinking, Problem Solving, Adaptability, Project Management, dan Communication.',
      ],
    },
    technologies: ['GCP', 'Cloud Run', 'Node.js', 'Python', 'Machine Learning', 'Team Leadership'],
  },
  {
    id: 'hmse-tup',
    position: { en: 'Ketua Himpunan Mahasiswa (President)', id: 'Ketua Himpunan Mahasiswa' },
    company: {
      en: 'Himpunan Mahasiswa Software Engineering (HMSE) — Telkom University Purwokerto',
      id: 'Himpunan Mahasiswa Software Engineering (HMSE) — Telkom University Purwokerto',
    },
    location: 'Purwokerto, Indonesia',
    type: 'organization',
    startDate: '2022-06-01',
    endDate: '2023-07-01',
    description: {
      en: 'Elected as President after serving as a staff member, leading 43 officers across 6 departments and managing 30 comprehensive work programs.',
      id: 'Terpilih sebagai Ketua Himpunan setelah aktif sebagai staf, memimpin 43 pengurus di 6 departemen dan mengelola 30 program kerja komprehensif.',
    },
    achievements: {
      en: [
        'Elected as President (Ketua Himpunan), leading 43 officers across 6 specialized departments.',
        'Managed end-to-end strategic planning, financial oversight, and execution of 30 comprehensive work programs (83.33% success rate).',
        'Revolutionized and standardized the organization document management, drafted AD/ART and SOPs.',
        'Coordinated 6 departments (PSDMs, Kominfo, Litbang, etc.) for synergistic work programs.',
      ],
      id: [
        'Terpilih sebagai Ketua Himpunan, memimpin 43 pengurus di 6 departemen terspesialisasi.',
        'Mengelola strategic planning end-to-end, financial oversight, dan eksekusi 30 program kerja komprehensif (tingkat keberhasilan 83.33%).',
        'Merevolusi dan menstandarkan manajemen dokumen organisasi, menyusun AD/ART dan SOP kepengurusan.',
        'Mengkoordinasikan 6 departemen (PSDMs, Kominfo, Litbang, dll.) untuk sinergi program kerja.',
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
      en: 'Studi Independen Bersertifikat Kampus Merdeka — Front-End Web and React Developer learning path.',
      id: 'Studi Independen Bersertifikat Kampus Merdeka — learning path Front-End Web and React Developer.',
    },
    achievements: {
      en: [
        'Participant in Kampus Merdeka Certified Independent Study program by Ministry of Education and Culture of the Republic of Indonesia.',
        'Completed Front-End Web and React Developer learning path: HTML, CSS, JavaScript, React Js, Node Js.',
        'Worked on a project to create a web-based application as part of the curriculum.',
        'Earned Menjadi Front-End Web Developer Expert certification.',
      ],
      id: [
        'Peserta program Studi Independen Bersertifikat Kampus Merdeka dari Kemendikbud RI.',
        'Menyelesaikan learning path Front-End Web and React Developer: HTML, CSS, JavaScript, React Js, Node Js.',
        'Mengerjakan proyek berbasis web sebagai bagian dari kurikulum.',
        'Memperoleh sertifikasi Menjadi Front-End Web Developer Expert.',
      ],
    },
    technologies: ['React', 'Node.js', 'HTML', 'CSS', 'JavaScript'],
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
        'Completed an intensive 2-month ReactJS bootcamp with a structured curriculum (component, state, props, hooks, routing, API integration).',
        'Built a React mini-project as part of the final evaluation.',
      ],
      id: [
        'Menyelesaikan bootcamp intensif ReactJS selama 2 bulan dengan kurikulum terstruktur (component, state, props, hooks, routing, API integration).',
        'Membangun mini-project React sebagai bagian dari evaluasi akhir.',
      ],
    },
    technologies: ['React', 'JavaScript', 'Web Development'],
  },
  {
    id: 'dpm-se-ittp',
    position: { en: 'Head of Legislative Body', id: 'Ketua Badan Legislatif' },
    company: {
      en: 'DPM SE ITTP (Dewan Perwakilan Mahasiswa Software Engineering)',
      id: 'DPM SE ITTP (Dewan Perwakilan Mahasiswa Software Engineering)',
    },
    location: 'Purwokerto, Indonesia',
    type: 'organization',
    startDate: '2023-01-01',
    endDate: '2024-01-01',
    description: {
      en: 'Played a key role in the formation of the first legislative body at the department level in ITTP.',
      id: 'Berperan aktif dalam pembentukan badan legislatif pertama di tingkat departemen di ITTP.',
    },
    achievements: {
      en: [
        'Played a key role in the formation of the first legislative body at the department level in ITTP.',
        'Organized and led meetings and sessions to establish student-related policies.',
      ],
      id: [
        'Berperan aktif dalam pembentukan badan legislatif pertama di tingkat departemen di ITTP.',
        'Mengatur dan memimpin rapat serta sidang untuk menyusun kebijakan terkait mahasiswa.',
      ],
    },
    technologies: ['Leadership', 'Public Speaking', 'Policy Making'],
  },
];
