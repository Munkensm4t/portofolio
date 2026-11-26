// Semua isi website ada di file ini. Edit saja, tidak perlu menyentuh file lain.

export const site = {
  name: 'Alif Daffa Apriansyah',
  title: 'Senior IT Officer',
  tagline:
    'Membangun dan menjaga sistem IT yang andal untuk lingkungan perbankan, sambil mendalami data science.',
  description:
    'Portofolio Alif Daffa Apriansyah, Senior IT Officer dengan fokus pada IT Operations, pengembangan aplikasi, dan data science.',
  email: 'email@contoh.com', // ganti dengan emailmu
  links: [
    { label: 'GitHub', href: 'https://github.com/username' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/username' },
  ],
  cv: '/cv.pdf', // taruh file CV di folder public/ dengan nama cv.pdf, atau hapus baris ini
};

export const about = [
  'Saya Senior IT Officer di PT. Mandiri International Technology (MITech), perusahaan ICT yang menyediakan layanan IT outsourcing, terutama untuk klien perbankan. Saya memimpin tim kecil yang menangani IT Application & Development serta IT Operation & Support.',
  'Latar belakang saya di Software Engineering (Teknik Informatika, Universitas Pancasila). Saat ini saya menempuh studi Magister Data Science di Universitas Bina Nusantara untuk memperdalam analisis data dan machine learning.',
];

export const experience = [
  {
    role: 'Senior IT Officer',
    org: 'PT. Mandiri International Technology (MITech)',
    period: 'Sekarang',
    points: [
      'Memimpin tim IT Application & Development dan IT Operation & Support.',
      'Mengelola infrastruktur, keamanan, dan kepatuhan IT untuk klien perbankan.',
      'Menyusun standar kerja dan praktik terbaik untuk tim.',
    ],
  },
  {
    role: 'IT Operations & Support',
    org: 'PT. Mandiri International Technology (MITech)',
    period: 'Awal karier',
    points: ['Mendukung operasional IT harian di posisi back office sebelum naik ke peran senior.'],
  },
];

export const projects = [
  {
    name: 'Nama Proyek 1',
    desc: 'Satu atau dua kalimat tentang masalah yang diselesaikan dan hasilnya.',
    tags: ['AWS', 'Python'],
    href: 'https://github.com/username/proyek-1',
  },
  {
    name: 'Nama Proyek 2',
    desc: 'Jelaskan peranmu dan dampaknya, misalnya efisiensi atau waktu yang dihemat.',
    tags: ['Microsoft 365', 'PowerShell'],
    href: 'https://github.com/username/proyek-2',
  },
  {
    name: 'Nama Proyek 3',
    desc: 'Proyek data science atau analisis dari studi Magistermu bisa ditaruh di sini.',
    tags: ['Data Science', 'SQL'],
    href: '',
  },
];

export const education = [
  {
    degree: 'Magister Data Science',
    school: 'Universitas Bina Nusantara',
    period: 'Sedang berjalan',
  },
  {
    degree: 'S1 Teknik Informatika',
    school: 'Universitas Pancasila',
    period: 'Lulus',
  },
];

export const skills = [
  { group: 'Infrastruktur', items: ['AWS', 'Microsoft 365', 'Entra ID', 'Disaster Recovery'] },
  { group: 'Pengembangan', items: ['Software Engineering', 'Scripting', 'Basis Data'] },
  { group: 'Data', items: ['Data Science', 'Analisis Data'] },
  { group: 'Kepemimpinan', items: ['Manajemen Tim', 'IT Governance', 'Kepatuhan Keamanan'] },
];
