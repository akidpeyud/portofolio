import {
  CERTIFICATES_DATA,
  GALLERY_DATA,
  INTERNSHIP_GALLERY_DATA,
  SERVICES_DATA,
  TESTIMONIALS_DATA,
} from './portfolioData';

const ALL_LEVELS = [
  {
    id: 'stasiun-peluncuran',
    number: '01',
    name: 'Stasiun Peluncuran',
    timeOfDay: 'Atmosfer Bumi',
    subtitle: 'Titik Awal Peluncuran',
    dialogs: [
      'Halo! Aku Astronot Akid. Nyalakan jetpack-mu, kita siap meluncur ke luar angkasa!',
      'Scroll ke bawah atau tekan Lanjut untuk terbang menuju Planet Asal.',
    ],
  },
  {
    id: 'planet-asal',
    number: '02',
    name: 'Planet Asal',
    timeOfDay: 'Orbit Rendah',
    subtitle: 'Tentang & Perlengkapan Skill',
    dialogs: [
      'Kita melintasi Planet Asal! Di sini tersimpan profil dan perlengkapan skill-ku.',
    ],
  },
  {
    id: 'sabuk-asteroid',
    number: '03',
    name: 'Sabuk Asteroid',
    timeOfDay: 'Orbit Menengah',
    subtitle: 'Arsip Misi & Proyek',
    dialogs: [
      'Waspada di Sabuk Asteroid! Pilih salah satu proyek untuk melihat log misinya.',
    ],
  },
  {
    id: 'galeri-magang',
    number: '04',
    name: 'Galeri Magang',
    timeOfDay: 'Pos Observasi',
    subtitle: 'Dokumentasi Magang',
    dialogs: [
      'Ini dia Pos Observasi! Geser untuk melihat foto-foto kegiatan selama magang.',
    ],
  },
  {
    id: 'sertifikasi',
    number: '05',
    name: 'Sertifikasi',
    timeOfDay: 'Rak Arsip',
    subtitle: 'Arsip Sertifikat',
    dialogs: [
      'Ini rak arsip stasiun! Arahkan kursor atau ketuk map untuk melihat sertifikat.',
    ],
  },
  {
    id: 'stasiun-luar-angkasa',
    number: '05',
    name: 'Stasiun Luar Angkasa',
    timeOfDay: 'Orbit Tinggi',
    subtitle: 'Dek Misi & Layanan',
    dialogs: [
      'Selamat datang di Stasiun Luar Angkasa. Cek dek misi untuk layanan kolaborasi!',
    ],
  },
  {
    id: 'kantin-galaksi',
    number: '06',
    name: 'Kantin Galaksi',
    timeOfDay: 'Nebula Dalam',
    subtitle: 'Transmisi Kru & Testimoni',
    dialogs: [
      'Singgah sejenak di Kantin Galaksi sambil mendengar testimoni para penjelajah!',
    ],
  },
  {
    id: 'satelit-komunikasi',
    number: '07',
    name: 'Satelit Komunikasi',
    timeOfDay: 'Luar Angkasa',
    subtitle: 'Kontak & Transmisi Pesan',
    dialogs: [
      'Kita tiba di Satelit Komunikasi! Kirim sinyal pesanmu sebelum misi berakhir.',
    ],
  },
];

export const LEVELS = ALL_LEVELS.filter((level) => {
  if (
    level.id === 'galeri-magang' &&
    GALLERY_DATA.length === 0 &&
    INTERNSHIP_GALLERY_DATA.length === 0
  ) {
    return false;
  }
  if (level.id === 'sertifikasi' && CERTIFICATES_DATA.length === 0) {
    return false;
  }
  if (level.id === 'stasiun-luar-angkasa' && SERVICES_DATA.length === 0) {
    return false;
  }
  if (level.id === 'kantin-galaksi' && TESTIMONIALS_DATA.length === 0) {
    return false;
  }
  return true;
});
