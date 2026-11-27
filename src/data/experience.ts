// Pengalaman profesional dan sertifikasi.
// Hanya tuliskan hal yang benar dan boleh dipublikasikan. Jangan masukkan data rahasia perusahaan atau klien.

export interface Role {
  title: string;
  company: string;
  period: string;
  summary: string;
  responsibilities: string[];
}

// TODO: cocokkan periode dengan riwayat kerja sebenarnya (CV).
export const experience: Role[] = [
  {
    title: 'Senior IT Officer',
    company: 'PT. Mandiri International Technology',
    period: '2025 – Present',
    summary:
      'Leads a small team covering IT Application & Development and IT Operations & Support for an ICT company serving enterprise and banking clients.',
    responsibilities: [
      'IT infrastructure management on-premise (Proxmox, Linux) and in the cloud (AWS)',
      'Application development and maintenance with Laravel and Flutter',
      'Containerized deployment with Docker and CI/CD pipelines for web and mobile apps',
      'IT operations and support, including service monitoring and day-to-day troubleshooting',
      'IT automation with Power Automate to digitize recurring business processes',
      'Digital transformation of internal workflows',
      'IT governance, security hardening, and compliance documentation',
    ],
  },
];

export type CertStatus = 'obtained' | 'in-progress' | 'planned';

export interface Cert {
  name: string;
  issuer: string;
  status: CertStatus;
}

// TODO PENTING: periksa status setiap item di bawah. Jangan tampilkan sertifikasi yang belum
// kamu miliki sebagai "obtained". Item bertanda "perlu dicek" belum kuketahui statusnya,
// jadi kuberi status paling konservatif.
export const certifications: Cert[] = [
  { name: 'Microsoft Azure AI Fundamentals (AI-900)', issuer: 'Microsoft', status: 'obtained' },
  { name: 'Microsoft Security, Compliance, and Identity Fundamentals (SC-900)', issuer: 'Microsoft', status: 'obtained' },
  { name: 'Microsoft Azure Fundamentals (AZ-900)', issuer: 'Microsoft', status: 'obtained' },
  { name: 'Microsoft Power Platform Fundamentals (PL-900)', issuer: 'Microsoft', status: 'obtained' },
  { name: 'Google IT Support Professional Certificate', issuer: 'Google', status: 'obtained' },
  { name: 'AWS Learning and Training', issuer: 'Amazon Web Services', status: 'in-progress' }, // perlu dicek
  { name: 'DevOps Professional Development', issuer: 'Self-directed', status: 'in-progress' }, // perlu dicek
  { name: 'IBM Full Stack Software Developer', issuer: 'IBM', status: 'planned' }, // perlu dicek
  { name: 'ITIL', issuer: 'Axelos / PeopleCert', status: 'planned' }, // perlu dicek
  { name: 'Linux Foundation Certified System Administrator (LFCS)', issuer: 'The Linux Foundation', status: 'planned' }, // perlu dicek
];

export const statusLabel: Record<CertStatus, string> = {
  obtained: 'Obtained',
  'in-progress': 'In Progress',
  planned: 'Planned',
};
