import simerahKojaImg from "../assets/projects/simerahkoja.webp";

export const HERO_DATA = {
  name: "Andika Dwi Putra",
  role: "Informatics Engineering Student | Full-Stack Developer | WebGIS & Data Enthusiast",
  tagline:
    "Mengubah data kompleks dan informasi spasial menjadi aplikasi web yang praktis dan berdampak.",
  primaryCta: {
    label: "Lihat karyaku",
    href: "#sabuk-asteroid",
  },
  secondaryCta: {
    label: "Hubungi aku",
    href: "#satelit-komunikasi",
  },
};

export const ABOUT_DATA = {
  background:
    "Aku mahasiswa Informatika di Universitas Nurdin Hamzah (IPK 3,91) dengan latar SMK jurusan Teknik Komputer dan Jaringan. Pada 2018–2021 aku mengambil jeda untuk belajar mandiri pemrograman dan literasi data, yang kemudian membawaku ke dunia teknologi sebagai Data Annotator.",
  experience:
    "Full Stack Engineer Intern di Dinas Pemadam Kebakaran dan Penyelamatan Kota Jambi (Agustus 2026 – November 2026). Project Administrator (freelance) di PT Mora Telematika Indonesia Tbk (April 2026 – sekarang). Data Annotator (paruh waktu) di ADVANCE.AI (November 2021 – November 2025).",
  specialization:
    "Pengembangan web full-stack, sistem spasial (WebGIS), dan perancangan database, didukung ketelitian dalam validasi data dan dokumentasi teknis.",
  cvUrl: "/cv-andika.pdf",
  cvLabel: "Unduh CV",
  inventory: [
    { name: "PHP 8.3", category: "Bahasa" },
    { name: "JavaScript", category: "Bahasa" },
    { name: "Laravel", category: "Backend" },
    { name: "Node.js", category: "Backend" },
    { name: "PostgreSQL (PostGIS)", category: "Database" },
    { name: "MySQL", category: "Database" },
    { name: "React.js", category: "Frontend" },
    { name: "HTML & CSS", category: "Frontend" },
    { name: "QGIS", category: "GIS & Data" },
    { name: "Data Mining & Analytics", category: "GIS & Data" },
  ],
};

export const QUESTS_DATA = [
  {
    id: "proyek-1",
    title: "SIMERAH KOJA",
    summary:
      "Sistem informasi dan WebGIS terintegrasi untuk Dinas Pemadam Kebakaran dan Penyelamatan Kota Jambi.",
    imageUrl: simerahKojaImg,
    imageAlt: "Ilustrasi proyek SIMERAH KOJA",
    accent: "#83D7EA",
    problem:
      "Dinas membutuhkan satu sistem untuk mengelola data personel, memetakan sarana pemadam kebakaran, dan melayani perizinan publik.",
    role: "Full Stack Engineer (magang)",
    process:
      "Merancang skema database relasional, lalu membangun modul web responsif dan fitur WebGIS dengan Laravel, PHP, MySQL, dan JavaScript.",
    result:
      "Portal administrasi terpusat dan peta interaktif untuk memantau sarana proteksi kebakaran di Kota Jambi.",
    demoUrl: "",
    githubUrl: "",
  },
  {
    id: "proyek-2",
    title: "SIRANDU",
    summary:
      "Platform WebGIS full-stack untuk manajemen dan peringatan dini banjir.",
    imageAlt: "Ilustrasi proyek SIRANDU",
    accent: "#FFD166",
    problem:
      "Penanganan banjir membutuhkan informasi spasial dan peringatan dini dalam satu platform.",
    role: "Full-Stack Developer",
    process: "Dibangun dengan React.js, Node.js, dan PostgreSQL.",
    result: "Sedang dalam pengembangan.",
    demoUrl: "",
    githubUrl: "",
  },
];

// Kosongkan array ini ([]) jika ingin menyembunyikan Stasiun Luar Angkasa & menu Layanan.
export const SERVICES_DATA = [];

// Kosongkan array ini ([]) jika ingin menyembunyikan Kantin Galaksi.
export const TESTIMONIALS_DATA = [];

// GANTI dengan email dan tautan asli sebelum dipublikasikan.
export const CONTACT_DATA = {
  email: "email@contoh.com",
  socials: [
    { label: "GitHub", url: "https://github.com/akidpeyud" },
    { label: "LinkedIn", url: "https://linkedin.com/in/andika-dwiputra" },
    { label: "Instagram", url: "https://instagram.com/dikaading" },
  ],
};
