export type ProjectCategory = 'Mobile' | 'Web';
export type ProjectStatus = 'Selesai' | 'Berjalan' | 'Prototype' | 'Latihan';
export type SkillCategory = 'Mobile' | 'Frontend' | 'Database' | 'Tools';

export interface ProfileData {
  name: string;
  initials: string;
  photoUrl: string;
  headline: string;
  subHeadline: string;
  summary: string;
  aboutParagraphs: string[];
  careerInterests: string[];
  institution: string;
  faculty: string;
  program: string;
  degree: string;
  educationStatus: string;
  educationPeriod: string;
  location: string;
  email: string;
  githubHandle: string;
  githubUrl: string;
  linkedinHandle: string;
  linkedinUrl: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  program: string;
  degree: string;
  period: string;
  status: string;
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  period: string;
  type: 'Proyek Mandiri' | 'Akademik' | 'Kolaborasi';
  description: string;
  deliverables: string[];
}

export type CertificateCategory =
  | 'Flutter & Dart'
  | 'React Native'
  | 'Git & GitHub'
  | 'Webinar & Lainnya';

export interface CertificateItem {
  id: string;
  title: string;
  category: CertificateCategory;
  issuer: string;
  date: string;
  credentialStatus: string;
  credentialCode: string;
  pdfFilename: string;
  pdfUrl: string;
  thumbnailUrl: string;
  topics: string[];
  summary: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  context: string;
  relatedProjects: string[];
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  status: ProjectStatus;
  year: string;
  summary: string;
  problemStatement: string;
  objective: string;
  targetUsers: string;
  roleAndContribution: string;
  features: string[];
  technologies: string[];
  previewVariant: 'todo' | 'laundry' | 'warung' | 'chat' | 'xaudyfx';
  repoStatus: string;
  repoUrl?: string;
  demoStatus: string;
  demoUrl?: string;
}

export const PROFILE_DATA: ProfileData = {
  name: 'Andika Tri Kurniawan',
  initials: 'ATK',
  photoUrl: '/assets/aistudio/PasPhotoDika_bd98baae.jpeg',
  headline: 'Software & Mobile Application Developer',
  subHeadline: 'Lulusan Baru Teknik Informatika · Universitas Indraprasta PGRI',
  summary:
    'Lulusan baru Teknik Informatika yang mengembangkan aplikasi mobile berbasis Flutter dan sistem perangkat lunak berbasis web dengan fokus pada struktur kode yang rapi, antarmuka yang mudah dipahami, dan solusi yang relevan bagi pengguna.',
  aboutParagraphs: [
    'Saya adalah lulusan baru (fresh graduate) program studi Teknik Informatika dari Universitas Indraprasta PGRI dengan minat utama pada pengembangan aplikasi mobile dan perangkat lunak. Selama masa perkuliahan hingga eksplorasi mandiri, saya aktif merancang berbagai prototipe serta sistem fungsional untuk memahami siklus pengembangan perangkat lunak secara utuh.',
    'Fokus pengembangan saya mencakup pembuatan antarmuka mobile yang responsif menggunakan Flutter dan Dart, integrasi penyimpanan data lokal maupun cloud, serta pembangunan aplikasi web menggunakan ekosistem JavaScript, React, Next.js, dan PHP Laravel.',
    'Melalui portofolio ini, setiap proyek disajikan secara transparan lengkap dengan konteks masalah, peran pribadi, fitur yang benar-benar diimplementasikan, serta status pengerjaannya.'
  ],
  careerInterests: [
    'Flutter & Mobile Application Development',
    'Front-End Web Engineering (React / Next.js)',
    'Full-Stack Sistem Informasi (Laravel & MySQL)',
    'UI/UX Prototyping & Arsitektur Aplikasi'
  ],
  institution: 'Universitas Indraprasta PGRI',
  faculty: 'Fakultas Teknik dan Ilmu Komputer',
  program: 'Teknik Informatika',
  degree: 'Sarjana (S1)',
  educationStatus: 'Lulusan Baru (Fresh Graduate)',
  educationPeriod: 'Lulusan Baru — Sarjana (S1) Teknik Informatika',
  location: 'Jakarta, Indonesia',
  email: 'andikatrikurniawan199@gmail.com',
  githubHandle: 'github.com/andikatrikurniawan',
  githubUrl: 'https://github.com/andikatrikurniawan',
  linkedinHandle: 'linkedin.com/in/andika-tri-kurniawan',
  linkedinUrl: 'https://www.linkedin.com/in/andika-tri-kurniawan'
};

export const EDUCATION_LIST: EducationItem[] = [
  {
    id: 'edu-unindra',
    institution: 'Universitas Indraprasta PGRI (UNINDRA)',
    program: 'Teknik Informatika',
    degree: 'Sarjana (S1)',
    period: 'Lulusan Baru',
    status: 'Lulus / Fresh Graduate',
    highlights: [
      'Mempelajari dasar rekayasa perangkat lunak, struktur data, pemrograman berorientasi objek (Java), serta perancangan basis data relasional (MySQL).',
      'Mengembangkan proyek aplikasi mobile lintas platform menggunakan Flutter dan manajemen data lokal SQLite.',
      'Menyusun dokumentasi kebutuhan produk (PRD) dan perancangan antarmuka sebelum implementasi kode.'
    ]
  }
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    id: 'exp-mobile',
    title: 'Pengembangan Aplikasi Mobile Mandiri',
    organization: 'Proyek Portofolio & Eksplorasi Teknis',
    period: '2024 – 2026',
    type: 'Proyek Mandiri',
    description:
      'Merancang dan membangun beberapa aplikasi mobile dengan Flutter, berfokus pada navigasi multi-halaman, pengelolaan state lokal, serta penyimpanan SQLite.',
    deliverables: [
      'Implementasi CRUD tugas harian pada Flutter To-Do List dengan SQLite.',
      'Perancangan alur navigasi, keranjang pesanan, dan konsep QR pada Warung Dayat Mobile App.',
      'Latihan manajemen input dan antarmuka percakapan pada Chat Application.'
    ]
  },
  {
    id: 'exp-web',
    title: 'Pengembangan Sistem Web & Antarmuka Produk',
    organization: 'Kolaborasi & Studi Kasus Aplikasi',
    period: '2024 – 2026',
    type: 'Kolaborasi',
    description:
      'Membangun konsep dan implementasi halaman web informasi bisnis, dashboard pengelolaan operasional laundry sepatu, serta platform komunitas edukasi.',
    deliverables: [
      'Perancangan alur pencatatan order pelanggan dan dashboard admin Laundry Sepatu.',
      'Strukturisasi halaman edukasi, komunitas, dan kemitraan pada XAUDYFX Website.',
      'Penerapan desain responsif berbasis komponen modular menggunakan React dan Laravel.'
    ]
  },
  {
    id: 'exp-academic',
    title: 'Praktikum & Studi Teknik Informatika',
    organization: 'Universitas Indraprasta PGRI',
    period: 'Masa Studi',
    type: 'Akademik',
    description:
      'Menyelesaikan kegiatan perkuliahan dan proyek pemrograman desktop, web, serta basis data dengan penekanan pada analisis kebutuhan dan pengujian alur utama.',
    deliverables: [
      'Pemodelan database relasional dengan MySQL dan SQLite.',
      'Pembuatan dokumen spesifikasi kebutuhan (PRD) dan kriteria penerimaan uji.',
      'Penggunaan Git & GitHub untuk pencatatan riwayat perubahan kode.'
    ]
  }
];

export const CERTIFICATE_CATEGORIES: Array<'Semua' | CertificateCategory> = [
  'Semua',
  'Flutter & Dart',
  'React Native',
  'Git & GitHub',
  'Webinar & Lainnya'
];

export const CERTIFICATE_LIST: CertificateItem[] = [
  {
    id: 'cert-react-native-fundamental',
    title: 'React Native Fundamental',
    category: 'React Native',
    issuer: 'MySkill · Apps Development with React Native',
    date: '1 Nov 2026',
    credentialStatus: 'Course Completion · 1 Jam',
    credentialCode: 'MS-20261101-bIXSU2kbDdDZhJJaKCrk',
    pdfFilename: 'Sertifikat_React_Native_Fundamental_MySkill.pdf',
    pdfUrl:
      '/assets/aistudio/130fcfb5-2707-4371-bd33-e277a09cfaa8-SERTIFIKAT_-_REACT_NATIVE_FUNDAMENTAL_fbf199e3.pdf',
    thumbnailUrl: '/assets/certificates/myskill-react-native-fundamental.png',
    topics: ['React Native', 'Mobile Components', 'Cross-Platform UI', 'JSX'],
    summary:
      'Penyelesaian e-learning MySkill topik Apps Development with React Native mencakup fondasi pengembangan antarmuka dan komponen aplikasi mobile.'
  },
  {
    id: 'cert-react-native-typescript',
    title: 'React Native with TypeScript',
    category: 'React Native',
    issuer: 'MySkill · Apps Development with React Native',
    date: '1 Nov 2026',
    credentialStatus: 'Course Completion · 1 Jam',
    credentialCode: 'MS-20261101-1XRfzr8awptCVUFPCVPY',
    pdfFilename: 'Sertifikat_React_Native_with_TypeScript_MySkill.pdf',
    pdfUrl:
      '/assets/aistudio/a472477b-3765-4abe-a071-7385607b427b-SERTIFIKAT_-_REACT_NATIVE_WITH_TYPESCRIPT_8e6a14f4.pdf',
    thumbnailUrl: '/assets/certificates/myskill-react-native-typescript.png',
    topics: ['React Native', 'TypeScript', 'Typed Props', 'State Typing'],
    summary:
      'Penyelesaian e-learning MySkill mengenai penerapan TypeScript untuk keamanan tipe data, props komponen, dan struktur kode React Native.'
  },
  {
    id: 'cert-git-github-repository',
    title: 'Git & GitHub Repository',
    category: 'Git & GitHub',
    issuer: 'MySkill · Git and GitHub',
    date: '23 Okt 2026',
    credentialStatus: 'Course Completion · 1 Jam',
    credentialCode: 'MS-20261023-SRcpGZraM82OIPzw6r04',
    pdfFilename: 'Sertifikat_Git_GitHub_Repository_MySkill.pdf',
    pdfUrl:
      '/assets/aistudio/0bb9d7ef-9a8d-4875-a575-253c054e4f0b-SERTIFIKAT_-_GIT___GITHUB_REPOSITORY_98155590.pdf',
    thumbnailUrl: '/assets/certificates/myskill-git-repository.png',
    topics: ['GitHub Repository', 'Branching', 'Remote Push/Pull', 'Collaboration'],
    summary:
      'Pelatihan pengelolaan repositori Git & GitHub meliputi pembuatan repository, sinkronisasi remote, serta alur kolaborasi kode.'
  },
  {
    id: 'cert-intro-git-github',
    title: 'Introduction to Git & GitHub',
    category: 'Git & GitHub',
    issuer: 'MySkill · Git and GitHub',
    date: '23 Okt 2026',
    credentialStatus: 'Course Completion · 1 Jam',
    credentialCode: 'MS-20261023-ckdSKBO07CjngzGGcdHr',
    pdfFilename: 'Sertifikat_Introduction_to_Git_GitHub_MySkill.pdf',
    pdfUrl:
      '/assets/aistudio/9272caff-5177-4f38-982a-76b5a0b58c9c-SERTIFIKAT_-_INTRODUCTION_TO_GIT___GITHUB_c7bb7ad8.pdf',
    thumbnailUrl: '/assets/certificates/myskill-git-intro.png',
    topics: ['Version Control', 'Git Commit', 'Staging Area', 'GitHub Basics'],
    summary:
      'Pengenalan sistem kontrol versi menggunakan Git dan GitHub untuk pencatatan riwayat perubahan kode secara terstruktur.'
  },
  {
    id: 'cert-flutter-sqlite',
    title: 'Applications with Databases (SQLite)',
    category: 'Flutter & Dart',
    issuer: 'MySkill · Apps Development with Flutter',
    date: '20 Okt 2026',
    credentialStatus: 'Course Completion · 1 Jam',
    credentialCode: 'MS-20261020-5Mx6HDO1Na2VXK7LUPSr',
    pdfFilename: 'Sertifikat_Applications_with_Databases_SQLite_MySkill.pdf',
    pdfUrl:
      '/assets/aistudio/80809112-f985-4ad6-9c85-7f1316dbe404-SERTIFIKAT_-_APPLICATIONS_WITH_DATABASES__SQLITE__a6db11bb.pdf',
    thumbnailUrl: '/assets/certificates/myskill-flutter-sqlite.png',
    topics: ['Flutter', 'SQLite', 'Local Persistence', 'CRUD Operations'],
    summary:
      'Implementasi penyimpanan basis data lokal SQLite pada aplikasi Flutter untuk pengelolaan data offline dan operasi CRUD.'
  },
  {
    id: 'cert-flutter-state',
    title: 'Interactivity and State Management',
    category: 'Flutter & Dart',
    issuer: 'MySkill · Apps Development with Flutter',
    date: '18 Okt 2026',
    credentialStatus: 'Course Completion · 1 Jam',
    credentialCode: 'MS-20261018-F2x477lHdG26pjMOWQA6',
    pdfFilename: 'Sertifikat_Interactivity_and_State_Management_MySkill.pdf',
    pdfUrl:
      '/assets/aistudio/935ec3c4-8b22-4ba4-af04-8095f40e3b4a-SERTIFIKAT_-_INTERACTIVITY_AND_STATE_MANAGEMENT_1e01db65.pdf',
    thumbnailUrl: '/assets/certificates/myskill-flutter-state.png',
    topics: ['StatefulWidget', 'User Interaction', 'State Updates', 'Form Input'],
    summary:
      'Pembelajaran interaktivitas antarmuka dan pengelolaan state pada aplikasi mobile Flutter.'
  },
  {
    id: 'cert-flutter-navigation',
    title: 'Navigation and Page Management',
    category: 'Flutter & Dart',
    issuer: 'MySkill · Apps Development with Flutter',
    date: '15 Okt 2026',
    credentialStatus: 'Course Completion · 1 Jam',
    credentialCode: 'MS-20261015-hsPpoSN2rPPcBnyinn5N',
    pdfFilename: 'Sertifikat_Navigation_and_Page_Management_MySkill.pdf',
    pdfUrl:
      '/assets/aistudio/a0c751b1-d7b0-452a-a0e6-891e2fdeda1f-SERTIFIKAT_-_NAVIGATION_AND_PAGE_MANAGEMENT_bba43756.pdf',
    thumbnailUrl: '/assets/certificates/myskill-flutter-navigation.png',
    topics: ['Navigator', 'Named Routes', 'Multi-Screen Flow', 'Argument Passing'],
    summary:
      'Pengaturan perpindahan antar halaman, manajemen tumpukan rute, dan pengiriman data antar layar di Flutter.'
  },
  {
    id: 'cert-flutter-ui',
    title: 'Creating Flexible and Expressive UI',
    category: 'Flutter & Dart',
    issuer: 'MySkill · Apps Development with Flutter',
    date: '15 Okt 2026',
    credentialStatus: 'Course Completion · 1 Jam',
    credentialCode: 'MS-20261015-rdgbB48mcBZcz8yHZZoD',
    pdfFilename: 'Sertifikat_Creating_Flexible_and_Expressive_UI_MySkill.pdf',
    pdfUrl:
      '/assets/aistudio/84a3a334-9166-45a6-9e93-22067b9af6bd-SERTIFIKAT_-_CREATING_FLEXIBLE_AND_EXPRESSIVE_UI_b46f4500.pdf',
    thumbnailUrl: '/assets/certificates/myskill-flutter-ui.png',
    topics: ['Responsive Layout', 'Flex & Expanded', 'Custom Widgets', 'Material UI'],
    summary:
      'Penyusunan tata letak antarmuka Flutter yang fleksibel, responsif, dan ekspresif untuk berbagai ukuran layar perangkat.'
  },
  {
    id: 'cert-flutter-package',
    title: 'Package and Dependency Management',
    category: 'Flutter & Dart',
    issuer: 'MySkill · Apps Development with Flutter',
    date: '14 Okt 2026',
    credentialStatus: 'Course Completion · 1 Jam',
    credentialCode: 'MS-20261014-wJ9wil4CU17baVsMF6qY',
    pdfFilename: 'Sertifikat_Package_and_Dependency_Management_MySkill.pdf',
    pdfUrl:
      '/assets/aistudio/f40a157c-28da-4907-9995-1b6648f66665-SERTIFIKAT_PACKAGE_AND_DEPENDENCY_MANAGEMENT_3625dc99.pdf',
    thumbnailUrl: '/assets/certificates/myskill-flutter-package.png',
    topics: ['pubspec.yaml', 'pub.dev Packages', 'Dependency Versioning', 'Plugins'],
    summary:
      'Manajemen dependensi, konfigurasi pubspec.yaml, dan integrasi paket eksternal pada proyek Flutter.'
  },
  {
    id: 'cert-dart-oop',
    title: 'Objects and Classes in Dart',
    category: 'Flutter & Dart',
    issuer: 'MySkill · Apps Development with Flutter',
    date: '14 Okt 2026',
    credentialStatus: 'Course Completion · 1 Jam',
    credentialCode: 'MS-20261014-OloSkMUKHfIU5Jihs2Nl',
    pdfFilename: 'Sertifikat_Objects_and_Classes_in_Dart_MySkill.pdf',
    pdfUrl:
      '/assets/aistudio/66fb2935-2c37-49b5-adc8-eaadb2f3be1a-SERTIFIKAT_Objects_and_Classes_in_Dart_c3c18298.pdf',
    thumbnailUrl: '/assets/certificates/myskill-dart-oop.png',
    topics: ['OOP Dart', 'Classes & Objects', 'Constructors', 'Inheritance'],
    summary:
      'Penerapan pemrograman berorientasi objek pada bahasa Dart meliputi class, constructor, method, dan pewarisan.'
  },
  {
    id: 'cert-dart-fundamentals',
    title: 'Dart Programming Fundamentals',
    category: 'Flutter & Dart',
    issuer: 'MySkill · Apps Development with Flutter',
    date: '14 Okt 2026',
    credentialStatus: 'Course Completion · 1 Jam',
    credentialCode: 'MS-20261014-ra8EdFjCXGRoOwmxNEfk',
    pdfFilename: 'Sertifikat_Dart_Programming_Fundamentals_MySkill.pdf',
    pdfUrl:
      '/assets/aistudio/98027532-0c82-4771-a08e-f966079cf2e0-SERTIFIKAT_DART_PROGRAMMING_FUNDAMENTALS_b06e9615.pdf',
    thumbnailUrl: '/assets/certificates/myskill-dart-fundamentals.png',
    topics: ['Dart Syntax', 'Null Safety', 'Control Flow', 'Functions'],
    summary:
      'Dasar pemrograman bahasa Dart mencakup tipe data, null safety, alur kontrol, dan fungsi sebagai fondasi Flutter.'
  },
  {
    id: 'cert-gnik-emotional-intelligence',
    title: 'Essential Skills: Emotional Intelligence',
    category: 'Webinar & Lainnya',
    issuer: 'GNIK × Kementerian Ketenagakerjaan RI (Maganghub)',
    date: '7 Okt 2026',
    credentialStatus: 'Pembekalan Magang Nasional · Nilai 75',
    credentialCode: 'GNIK-KEMNAKER-2026',
    pdfFilename: 'Sertifikat_Essential_Skills_Emotional_Intelligence_GNIK.pdf',
    pdfUrl:
      '/assets/aistudio/e8f52a51-a528-45eb-93ed-33405e591296-f25992a1-41aa-424b-9b9c-21cbf18d7250_copy_4c0fa3cf.pdf',
    thumbnailUrl: '/assets/certificates/gnik-emotional-intelligence.png',
    topics: ['Emotional Intelligence', 'Komunikasi Tim', 'Pembekalan Kerja', 'Nilai 75'],
    summary:
      'Sertifikat keberhasilan mengikuti Pembekalan 12+ Essential Skills Program Magang Nasional oleh Gerakan Nasional Indonesia Kompeten (GNIK) & Kemnaker RI.'
  },
  {
    id: 'cert-dunia-coding-vibe-coding',
    title: 'Webinar Series #130 — Vibe Coding',
    category: 'Webinar & Lainnya',
    issuer: 'Dunia Coding',
    date: '9 Jun 2026',
    credentialStatus: 'Peserta Webinar · 2 Jam Pembelajaran',
    credentialCode: 'E-WS130-0001',
    pdfFilename: 'Sertifikat_Webinar_Vibe_Coding_DuniaCoding.pdf',
    pdfUrl:
      '/assets/aistudio/9dea4c15-7aa4-4435-9a81-add98e1772f2-Sertifikat-Andika_Tri_Kurniawan_2f6f8e42.pdf',
    thumbnailUrl: '/assets/certificates/dunia-coding-vibe-coding.png',
    topics: ['AI-Assisted Coding', 'Product Prototyping', 'Web Development', 'Era AI'],
    summary:
      'E-Certificate kepesertaan Webinar Series #130 Dunia Coding bertema "Dari Nol Sampai Cuan: Cara Mulai Vibe Coding dan Hasilkan Uang di Era AI".'
  },
  {
    id: 'cert-unindra-campus-championship',
    title: 'From Campus to Championship',
    category: 'Webinar & Lainnya',
    issuer: 'Prodi Teknik Informatika UNINDRA & SAKAINTEK',
    date: '12 Des 2025',
    credentialStatus: 'Sertifikat Partisipasi · Peserta',
    credentialCode: 'UNINDRA-TI-2025',
    pdfFilename: 'Sertifikat_From_Campus_to_Championship_UNINDRA.pdf',
    pdfUrl:
      '/assets/aistudio/621c9405-d1e2-4600-909f-69577ac1c81c-Sertifikat__partisipasi_from_campus__champions_0bac3521.pdf',
    thumbnailUrl: '/assets/certificates/unindra-campus-championship.png',
    topics: ['Kompetisi Nasional', 'Teknik Informatika', 'UNINDRA', 'SAKAINTEK'],
    summary:
      'Sertifikat partisipasi pada kegiatan "From Campus to Championship: Peluang Berprestasi di Tingkat Nasional" oleh Program Studi Teknik Informatika UNINDRA.'
  }
];

export const SKILL_CATEGORIES: Array<'Semua' | SkillCategory> = [
  'Semua',
  'Mobile',
  'Frontend',
  'Database',
  'Tools'
];

export const SKILLS_LIST: SkillItem[] = [
  {
    id: 'skill-flutter',
    name: 'Flutter',
    category: 'Mobile',
    context: 'Framework utama untuk membangun UI lintas platform, navigasi halaman, dan aplikasi MVP Android.',
    relatedProjects: ['Flutter To-Do List', 'Warung Dayat Mobile App', 'Chat Application']
  },
  {
    id: 'skill-dart',
    name: 'Dart',
    category: 'Mobile',
    context: 'Bahasa pemrograman untuk logika aplikasi, pemodelan data lokal, dan manajemen state Flutter.',
    relatedProjects: ['Flutter To-Do List', 'Warung Dayat Mobile App']
  },
  {
    id: 'skill-react',
    name: 'React',
    category: 'Frontend',
    context: 'Pembangunan antarmuka web berbasis komponen modular dengan state client-side yang terstruktur.',
    relatedProjects: ['XAUDYFX Website', 'Personal Portfolio Web']
  },
  {
    id: 'skill-nextjs',
    name: 'Next.js',
    category: 'Frontend',
    context: 'Strukturisasi halaman web modern, routing, dan optimasi rendering konten portofolio maupun landing page.',
    relatedProjects: ['XAUDYFX Website']
  },
  {
    id: 'skill-js',
    name: 'JavaScript',
    category: 'Frontend',
    context: 'Pengelolaan interaktivitas DOM, validasi form, dan logika antarmuka pada aplikasi web.',
    relatedProjects: ['XAUDYFX Website', 'Laundry Sepatu Management System']
  },
  {
    id: 'skill-sqlite',
    name: 'SQLite',
    category: 'Database',
    context: 'Penyimpanan data terstruktur secara lokal pada perangkat mobile untuk akses offline.',
    relatedProjects: ['Flutter To-Do List']
  },
  {
    id: 'skill-mysql',
    name: 'MySQL',
    category: 'Database',
    context: 'Perancangan tabel relasional untuk data pelanggan, layanan, dan riwayat transaksi web.',
    relatedProjects: ['Laundry Sepatu Management System']
  },
  {
    id: 'skill-firebase',
    name: 'Firebase',
    category: 'Database',
    context: 'Eksplorasi layanan autentikasi dan sinkronisasi data cloud untuk kebutuhan aplikasi mobile.',
    relatedProjects: ['Chat Application']
  },
  {
    id: 'skill-git',
    name: 'Git & GitHub',
    category: 'Tools',
    context: 'Version control untuk mencatat riwayat perubahan kode dan penyimpanan source code proyek.',
    relatedProjects: ['Seluruh Proyek Portofolio']
  },
  {
    id: 'skill-figma',
    name: 'Figma',
    category: 'Tools',
    context: 'Penyusunan wireframe, user flow, dan design system sebelum tahap penulisan kode.',
    relatedProjects: ['Warung Dayat Mobile App', 'Personal Portfolio']
  }
];

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'proj-todo',
    slug: 'flutter-to-do-list',
    title: 'Flutter To-Do List',
    category: 'Mobile',
    status: 'Selesai',
    year: '2025',
    summary:
      'Aplikasi pengelolaan daftar tugas harian berbasis Flutter dengan penyimpanan lokal SQLite agar catatan tetap tersimpan tanpa koneksi internet.',
    problemStatement:
      'Pengguna membutuhkan pencatat tugas yang ringan, cepat dibuka, dan tetap menyimpan daftar pekerjaan secara lokal di perangkat tanpa bergantung pada login atau server eksternal.',
    objective:
      'Menyediakan aplikasi produktivitas sederhana untuk membuat, memperbarui, menandai selesai, dan menghapus tugas harian secara offline.',
    targetUsers: 'Mahasiswa dan pengguna harian yang membutuhkan pencatat tugas ringan di perangkat Android.',
    roleAndContribution:
      'Merancang struktur model data tugas, mengimplementasikan operasi CRUD SQLite pada Flutter, serta menyusun antarmuka daftar tugas yang bersih.',
    features: [
      'Tambah, ubah, dan hapus tugas harian secara lokal',
      'Penandaan status tugas selesai dan belum selesai',
      'Penyimpanan persisten menggunakan basis data SQLite',
      'Filter tampilan tugas untuk memantau prioritas pekerjaan'
    ],
    technologies: ['Flutter', 'Dart', 'SQLite'],
    previewVariant: 'todo',
    repoStatus: 'Tersedia untuk peninjauan lokal / siap dipublikasikan di GitHub',
    repoUrl: 'https://github.com/andikatrikurniawan',
    demoStatus: 'Tampilan UI & arsitektur tersedia pada pratinjau portofolio'
  },
  {
    id: 'proj-laundry',
    slug: 'laundry-sepatu-management-system',
    title: 'Laundry Sepatu Management System',
    category: 'Web',
    status: 'Berjalan',
    year: '2025',
    summary:
      'Sistem pengelolaan layanan cuci sepatu yang mencakup pencatatan pelanggan, status pengerjaan sepatu, serta dashboard admin operasional.',
    problemStatement:
      'Pencatatan pesanan laundry sepatu secara manual rentan menimbulkan kesalahan status pengerjaan, data pelanggan tercecer, dan kesulitan merekap riwayat layanan.',
    objective:
      'Digitalisasi alur penerimaan pesanan, pemantauan progres pencucian, dan pengelolaan data pelanggan dalam satu dashboard terpusat.',
    targetUsers: 'Pemilik usaha laundry sepatu dan staf operasional kasir/admin.',
    roleAndContribution:
      'Merancang skema tabel pelanggan dan pesanan pada MySQL, menyusun struktur dashboard admin berbasis web, serta merapikan alur pembaruan status layanan.',
    features: [
      'Manajemen data pelanggan dan riwayat order sepatu',
      'Pencatatan paket layanan cuci serta estimasi selesai',
      'Pembaruan status pengerjaan (Diterima, Dicuci, Selesai, Diambil)',
      'Dashboard ringkasan pesanan aktif untuk operasional admin'
    ],
    technologies: ['PHP', 'Laravel', 'MySQL', 'JavaScript'],
    previewVariant: 'laundry',
    repoStatus: 'Repository dalam tahap finalisasi dokumentasi',
    demoStatus: 'Prototipe alur dashboard admin tersedia pada pratinjau'
  },
  {
    id: 'proj-warung',
    slug: 'warung-dayat-mobile-app',
    title: 'Warung Dayat Mobile App',
    category: 'Mobile',
    status: 'Prototype',
    year: '2025',
    summary:
      'Aplikasi mobile bertema warung dengan navigasi kategori menu, pengelolaan keranjang belanja, dan konsep pemindaian/tampilan QR untuk kemudahan transaksi.',
    problemStatement:
      'UMKM warung membutuhkan alur pemesanan dan penghitungan total belanja yang lebih praktis serta modern bagi pelanggan reguler.',
    objective:
      'Membuat prototipe aplikasi mobile yang memudahkan pemilihan item warung, kalkulasi keranjang otomatis, dan alur konfirmasi QR.',
    targetUsers: 'Pelanggan warung harian dan pengelola UMKM lokal.',
    roleAndContribution:
      'Menyusun wireframe antarmuka di Figma dan membangun halaman navigasi menu, state keranjang belanja, serta layar fitur QR di Flutter.',
    features: [
      'Katalog menu dan kategori produk kebutuhan warung',
      'Keranjang belanja interaktif dengan perhitungan subtotal otomatis',
      'Alur tampilan kode QR untuk simulasi konfirmasi pesanan',
      'Navigasi bawah (bottom navigation) antar layar utama'
    ],
    technologies: ['Flutter', 'Dart', 'Figma'],
    previewVariant: 'warung',
    repoStatus: 'Prototipe internal & artefak UI',
    demoStatus: 'Simulasi layar menu, keranjang, dan QR tersedia di detail proyek'
  },
  {
    id: 'proj-chat',
    slug: 'chat-application',
    title: 'Chat Application',
    category: 'Mobile',
    status: 'Latihan',
    year: '2024',
    summary:
      'Proyek latihan aplikasi percakapan dengan beberapa halaman navigasi, daftar kontak percakapan, serta pengelolaan input teks pesan.',
    problemStatement:
      'Dibutuhkan latihan implementasi alur multi-layar, tata letak daftar pesan dinamis, dan validasi input pada aplikasi mobile.',
    objective:
      'Memahami struktur layout ruang percakapan, manajemen state input pesan, dan transisi antar halaman daftar obrolan ke ruang chat.',
    targetUsers: 'Proyek pembelajaran internal pengembangan antarmuka komunikasi mobile.',
    roleAndContribution:
      'Membangun antarmuka daftar obrolan, ruang pesan dengan tata letak gelembung percakapan, dan pengelolaan state pengiriman pesan lokal.',
    features: [
      'Halaman daftar percakapan dengan ringkasan pesan terakhir',
      'Halaman ruang obrolan dengan pengelolaan input & tombol kirim',
      'Pemisahan tampilan pesan pengirim dan penerima secara responsif',
      'Eksplorasi struktur integrasi layanan Firebase'
    ],
    technologies: ['Flutter', 'Dart', 'Firebase'],
    previewVariant: 'chat',
    repoStatus: 'Proyek latihan pembelajaran (tidak dipublikasikan sebagai produk produksi)',
    demoStatus: 'Catatan jujur PRD: berfokus pada antarmuka & pengelolaan input pembelajaran'
  },
  {
    id: 'proj-xaudyfx',
    slug: 'xaudyfx-website',
    title: 'XAUDYFX Website',
    category: 'Web',
    status: 'Prototype',
    year: '2026',
    summary:
      'Website bertema trading, edukasi finansial, komunitas, dan informasi kemitraan dengan struktur konten yang terorganisasi.',
    problemStatement:
      'Komunitas edukasi trading membutuhkan portal web informatif yang memisahkan materi edukasi, profil komunitas, serta kanal kemitraan secara jelas.',
    objective:
      'Menyajikan landing page dan struktur informasi komunitas yang modern, responsif, dan mudah dinavigasi di desktop maupun mobile.',
    targetUsers: 'Anggota komunitas pembelajaran trading dan calon partner kolaborasi.',
    roleAndContribution:
      'Mengembangkan struktur halaman utama, komponen informasi edukasi, bagian komunitas, dan tata letak responsif berbasis web modern.',
    features: [
      'Halaman utama dengan pengenalan program edukasi dan komunitas',
      'Struktur bagian materi edukasi terkurasi bagi anggota',
      'Informasi program kemitraan (partner) dengan alur ajakan jelas',
      'Tata letak dark theme modern dengan keterbacaan tinggi'
    ],
    technologies: ['React', 'Next.js', 'JavaScript'],
    previewVariant: 'xaudyfx',
    repoStatus: 'Ruang lingkup kontribusi & status rilis disesuaikan sebelum publikasi final',
    demoStatus: 'Pratinjau visual struktur halaman tersedia di portofolio'
  }
];
