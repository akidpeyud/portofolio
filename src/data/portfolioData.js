import simerahKojaImg from "../assets/projects/simerahkoja.webp";
import siranduImg from "../assets/projects/sirandu.png";
import sigBadungImg from "../assets/projects/sig-badung.png";
import githubReposImg from "../assets/projects/github-repos.jpg";
import solo01Img from "../assets/magang/solo-01.webp";
import solo02Img from "../assets/magang/solo-02.webp";
import solo03Img from "../assets/magang/solo-03.webp";
import solo04Img from "../assets/magang/solo-04.webp";
import solo05Img from "../assets/magang/solo-05.webp";
import solo06Img from "../assets/magang/solo-06.webp";
import grup01Img from "../assets/magang/grup-01.webp";
import grup02Img from "../assets/magang/grup-02.webp";
import grup03Img from "../assets/magang/grup-03.webp";
import grup04Img from "../assets/magang/grup-04.webp";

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
    href: "#mission-control",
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
    demoUrl: "https://simerahkojaa.free.nf/",
    githubUrl: "",
  },
  {
    id: "proyek-2",
    title: "SIRANDU",
    summary:
      "Platform WebGIS full-stack untuk manajemen dan peringatan dini banjir.",
    imageUrl: siranduImg,
    imageAlt: "Logo proyek SIRANDU",
    accent: "#FFD166",
    problem:
      "Penanganan banjir membutuhkan informasi spasial dan peringatan dini dalam satu platform.",
    role: "Backend Developer",
    process: "Dibangun dengan React.js, Node.js, dan PostgreSQL.",
    result: "Sedang dalam pengembangan.",
    demoUrl: "",
    githubUrl: "https://github.com/akidpeyud/SIRANDU",
  },
  {
    id: "proyek-3",
    title: "SIG Badung",
    summary:
      "Jelajahi Pesona Keindahan & Destinasi Kabupaten Badung, Bali. Mulai petualangan digitalmu sekarang melalui peta interaktif mutakhir kami.",
    imageUrl: sigBadungImg,
    imageAlt: "Tampilan halaman utama SIG Badung (BadungExplore)",
    accent: "#6EE7B7",
    problem:
      "Wisatawan membutuhkan peta interaktif terpadu untuk menemukan berbagai destinasi di Kabupaten Badung, Bali.",
    role: "WebGIS Developer",
    process:
      "Menyusun titik koordinat pantai, hotel, dan kuliner ke dalam antarmuka peta interaktif berbasis web.",
    result:
      "Mulai petualangan digitalmu sekarang! Temukan titik koordinat pantai tercantik, hotel termewah, hingga spot kuliner tersembunyi di Badung melalui peta interaktif mutakhir kami.",
    demoUrl: "https://akidpeyud.github.io/SIG-Badung/",
    githubUrl: "",
  },
  {
    id: "proyek-4",
    title: "Repositori GitHub",
    summary:
      "Jelajahi proyek, eksperimen, dan kode sumber lainnya yang aku kerjakan di GitHub.",
    imageUrl: githubReposImg,
    imageAlt: "Ilustrasi repositori GitHub Andika",
    accent: "#A78BFA",
    externalUrl: "https://github.com/akidpeyud?tab=repositories",
    externalLabel: "Buka GitHub",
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

// Data Galeri "Foto Bergantung di Planet" (8 foto)
export const GALLERY_DATA = [
  { src: "/foto/foto-01.jpeg", alt: "Dokumentasi kegiatan 1" },
  { src: "/foto/foto-02.jpeg", alt: "Dokumentasi kegiatan 2" },
  { src: "/foto/foto-03.jpeg", alt: "Dokumentasi kegiatan 3" },
  { src: "/foto/foto-04.jpeg", alt: "Dokumentasi kegiatan 4" },
  { src: "/foto/foto-05.jpeg", alt: "Dokumentasi kegiatan 5" },
  { src: "/foto/foto-06.jpeg", alt: "Dokumentasi kegiatan 6" },
  { src: "/foto/foto-07.jpeg", alt: "Dokumentasi kegiatan 7" },
  { src: "/foto/foto-08.jpeg", alt: "Dokumentasi kegiatan 8" },
];

// Data Sertifikat (rak arsip antariksa).
// Kosongkan array ini ([]) untuk menyembunyikan section & menu Sertifikat.
// Letakkan file gambar/PDF di public/sertifikat/. Untuk PDF, script prebuild otomatis membuat preview JPG lebar 1200px.
export const CERTIFICATES_DATA = [
  {
    id: "sertif-01",
    title: "Piagam Penghargaan Magang – SIMERAH KOJA (Nilai A)",
    issuer: "Dinas Pemadam Kebakaran dan Penyelamatan Kota Jambi",
    year: "2026",
    image: "/sertifikat/sertif-01.jpg",
    file: "/sertifikat/sertif-01.pdf",
    url: "",
  },
  {
    id: "sertif-02",
    title: "Kuliah Umum: Penulisan Ilmiah dan Web Scraping",
    issuer: "FILKOM Universitas Nurdin Hamzah",
    year: "2026",
    image: "/sertifikat/sertif-02.jpg",
    file: "/sertifikat/sertif-02.pdf",
    url: "",
  },
  {
    id: "sertif-03",
    title: "Panitia Seminar Cybersecurity untuk Generasi Muda",
    issuer: "HIMATEKNO & UKM STACKHUB UNH",
    year: "2026",
    image: "/sertifikat/sertif-03.jpg",
    file: "",
    url: "",
  },
  {
    id: "sertif-04",
    title: "Peserta Seminar Hasil MBKM",
    issuer: "Prodi Teknik Informatika, FILKOM UNH",
    year: "2025",
    image: "/sertifikat/sertif-04.jpg",
    file: "",
    url: "",
  },
  {
    id: "sertif-05",
    title: "Panitia INCampFormatic 24 (Internet of Things)",
    issuer: "HIMATIKA Universitas Nurdin Hamzah",
    year: "2024",
    image: "/sertifikat/sertif-05.jpg",
    file: "",
    url: "",
  },
  {
    id: "sertif-06",
    title: "Peserta INCampFormatic 23 (AI & Cyber Security)",
    issuer: "Teknik Informatika Universitas Nurdin Hamzah",
    year: "2023",
    image: "/sertifikat/sertif-06.jpg",
    file: "",
    url: "",
  },
  {
    id: "sertif-07",
    title: "Sosialisasi dan Edukasi Paten bagi Perguruan Tinggi",
    issuer: "Kantor Wilayah Kementerian Hukum Jambi",
    year: "2026",
    image: "/sertifikat/sertif-07.jpg",
    file: "/sertifikat/sertif-07.pdf",
    url: "",
  },
  {
    id: "sertif-08",
    title: "Webinar Nasional: Beyond IT – Exploring Technology Across Professions",
    issuer: "Himpunan Mahasiswa Sistem Informasi UNH",
    year: "2026",
    image: "/sertifikat/sertif-08.jpg",
    file: "",
    url: "",
  },
];

// Foto dokumentasi magang: foto sendiri dulu (1-6), lalu foto grup (7-10)
export const INTERNSHIP_GALLERY_DATA = [
  { id: "magang-1", title: "Solo 1", imageUrl: solo01Img, imageAlt: "Dokumentasi magang sendiri 1" },
  { id: "magang-2", title: "Solo 2", imageUrl: solo02Img, imageAlt: "Dokumentasi magang sendiri 2" },
  { id: "magang-3", title: "Solo 3", imageUrl: solo03Img, imageAlt: "Dokumentasi magang sendiri 3" },
  { id: "magang-4", title: "Solo 4", imageUrl: solo04Img, imageAlt: "Dokumentasi magang sendiri 4" },
  { id: "magang-5", title: "Solo 5", imageUrl: solo05Img, imageAlt: "Dokumentasi magang sendiri 5" },
  { id: "magang-6", title: "Solo 6", imageUrl: solo06Img, imageAlt: "Dokumentasi magang sendiri 6" },
  { id: "magang-7", title: "Tim 1", imageUrl: grup01Img, imageAlt: "Dokumentasi magang bersama tim 1" },
  { id: "magang-8", title: "Tim 2", imageUrl: grup02Img, imageAlt: "Dokumentasi magang bersama tim 2" },
  { id: "magang-9", title: "Tim 3", imageUrl: grup03Img, imageAlt: "Dokumentasi magang bersama tim 3" },
  { id: "magang-10", title: "Tim 4", imageUrl: grup04Img, imageAlt: "Dokumentasi magang bersama tim 4" },
];
