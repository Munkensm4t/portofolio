// Informasi umum situs. Kolom bertanda TODO harus kamu ganti sebelum dipublikasikan.

export const site = {
  name: 'Alif Daffa',
  fullName: 'Alif Daffa Apriansyah',
  logo: 'ALIF',
  title: 'Senior IT Officer',
  location: 'Indonesia',
  url: 'https://alifdaffa.dev', // TODO: samakan dengan `site` di astro.config.mjs
  email: 'your.email@example.com', // TODO
  linkedin: 'https://www.linkedin.com/in/your-profile', // TODO
  github: 'https://github.com/your-username', // TODO
  resume: '/resume.pdf', // TODO: taruh file CV di public/resume.pdf
  description:
    'Alif Daffa is a Senior IT Officer specializing in IT Infrastructure, Cloud Computing, DevOps, and Application Development. Based in Indonesia and open to global opportunities.',
  keywords: [
    'IT Infrastructure',
    'DevOps',
    'Cloud Computing',
    'AWS',
    'Docker',
    'Proxmox',
    'IT Governance',
    'Automation',
    'Laravel',
  ],
};

export const nav = [
  { label: 'Work', href: '/#work', id: 'work' },
  { label: 'About', href: '/#about', id: 'about' },
  { label: 'Expertise', href: '/#expertise', id: 'expertise' },
  { label: 'Experience', href: '/#experience', id: 'experience' },
  { label: 'Contact', href: '/#contact', id: 'contact' },
];

export const aboutHighlights = [
  'Senior IT Officer leading IT Application & Development and IT Operations & Support',
  'Hands-on IT infrastructure: Linux, Proxmox, Docker, and AWS',
  'Cloud and DevOps delivery with CI/CD pipelines and containerized deployments',
  'Application development with Laravel, Flutter, and REST APIs',
  'Automation and digital transformation of everyday business processes',
  'Open to international opportunities in infrastructure, DevOps, and cloud',
];

export const expertise = [
  {
    no: '01',
    title: 'Infrastructure & Systems',
    items: ['Linux', 'Proxmox', 'Windows Server', 'Networking', 'Server Administration'],
  },
  {
    no: '02',
    title: 'Cloud & DevOps',
    items: ['AWS', 'Docker', 'CI/CD', 'Nginx', 'Git', 'GitHub Actions', 'Infrastructure Management'],
  },
  {
    no: '03',
    title: 'Application Development',
    items: ['PHP', 'Laravel', 'Python', 'Flutter', 'Astro', 'REST API'],
  },
  {
    no: '04',
    title: 'IT Operations & Governance',
    items: ['IT Support', 'IT GRC', 'ITSM', 'IT Automation', 'IT Governance', 'Risk Management'],
  },
];
