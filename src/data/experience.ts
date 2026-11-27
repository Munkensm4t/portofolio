// Pengalaman profesional, pendidikan, dan sertifikasi (disesuaikan dengan CV).
// Hanya tuliskan hal yang benar dan boleh dipublikasikan. Jangan masukkan data rahasia perusahaan atau klien.

export interface Role {
  title: string;
  company: string;
  period: string;
  summary: string;
  responsibilities: string[];
}

export const experience: Role[] = [
  {
    title: 'Senior IT Officer',
    company: 'PT. Mandiri International Technology (MITech)',
    period: 'Jul 2026 – Present',
    summary:
      'Leads a team covering IT Application & Development and IT Operations & Support at an IT outsourcing company serving banking clients.',
    responsibilities: [
      'Lead the team and mentor members on troubleshooting and project delivery',
      'Develop and maintain IT Governance Guidelines',
      'Deploy and manage internal Laravel applications as Docker containers on an on-premise Proxmox environment, with one dedicated VM per application for isolation',
      'Configure and maintain Nginx as a reverse proxy that exposes internal applications to public domains, along with the supporting database service',
      'Administer Microsoft 365, Entra ID, Exchange Online, and shared mailboxes',
      'Provide Level 2/3 support for complex infrastructure and application issues',
      'Coordinate with vendors for hardware, software, licensing, and maintenance',
      'Research and evaluate IT products to support procurement and technology decisions',
    ],
  },
  {
    title: 'IT Application',
    company: 'PT. Mandiri International Technology (MITech)',
    period: 'Feb 2025 – Jun 2026',
    summary: 'Built and deployed internal and monitoring applications, from backend to mobile release.',
    responsibilities: [
      'Built the backend of an Applicant Tracking System (ATS) for the Talent Acquisition team with Laravel and MySQL',
      'Developed and maintained a Flutter Android app for IoT environment monitoring, delivering features in step with the web platform',
      'Managed the end-to-end mobile release process: APK/AAB builds and Google Play publishing',
      'Deployed the monitoring application on AWS with Docker across three EC2 instances, configuring ALB, NLB, target groups, health checks, SSL, S3, and security groups',
      'Deployed an open-source inventory management system on an on-premise IIS server',
      'Designed the company profile website in Figma and deployed it on shared hosting',
      'Automated laptop loan agreement and laptop hardening letters with Power Automate',
    ],
  },
  {
    title: 'IT Support',
    company: 'PT. Mandiri International Technology (MITech)',
    period: 'Feb 2024 – Jan 2025',
    summary: 'First-line IT support for company users.',
    responsibilities: [
      'Installed and configured software and hardware on user devices',
      'Monitored the helpdesk system and handled user requests',
      'Researched and evaluated IT products for procurement',
    ],
  },
  {
    title: 'IT Support Intern',
    company: 'PT. Mandiri International Technology (MITech)',
    period: 'Sep 2023 – Jan 2024',
    summary: 'Internship in IT support and helpdesk operations.',
    responsibilities: [
      'Kept laptops in working condition and handled software and hardware installation',
      'Monitored the helpdesk system',
      'Conducted IT product research and evaluation',
    ],
  },
  {
    title: 'IT Intern',
    company: 'BCA Insurance',
    period: 'Dec 2022',
    summary: 'Short internship in IT support.',
    responsibilities: [
      'Ensured computers were in working order and handled software and hardware installation',
      'Monitored the helpdesk system',
    ],
  },
];

export const education = [
  {
    degree: "Master's Degree, Informatics Engineering (Data Science)",
    school: 'Bina Nusantara University',
    period: 'Jun 2025 – Present',
  },
  {
    degree: "Bachelor's Degree, Informatics Engineering (Software Engineering)",
    school: 'Universitas Pancasila',
    period: 'Aug 2018 – Aug 2022',
  },
];

export type CertStatus = 'obtained' | 'in-progress' | 'planned';

export interface Cert {
  name: string;
  issuer: string;
  status: CertStatus;
}

// Item "obtained" diambil dari CV. Item "in-progress" dan "planned" TIDAK ada di CV,
// jadi statusnya perlu kamu konfirmasi sendiri. Hapus yang tidak relevan.
export const certifications: Cert[] = [
  { name: 'Microsoft Certified: Azure AI Fundamentals (AI-900)', issuer: 'Microsoft', status: 'obtained' },
  { name: 'Microsoft Certified: Security, Compliance, and Identity Fundamentals (SC-900)', issuer: 'Microsoft', status: 'obtained' },
  { name: 'Microsoft Certified: Azure Fundamentals (AZ-900)', issuer: 'Microsoft', status: 'obtained' },
  { name: 'Microsoft Certified: Power Platform Fundamentals (PL-900)', issuer: 'Microsoft', status: 'obtained' },
  { name: 'Software Engineering Certificate of Competence', issuer: 'LSP Universitas Pancasila', status: 'obtained' },
  { name: 'AWS Cloud Architecting Training (Digital Talent Scholarship 2023)', issuer: 'Fresh Graduate Academy', status: 'obtained' },
  { name: 'Google IT Support (Coursera)', issuer: 'Google', status: 'obtained' },
  { name: 'TestRail Technical Certification for Partners (P01)', issuer: 'TestRail', status: 'obtained' },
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
