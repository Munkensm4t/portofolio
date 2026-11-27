// Studi kasus proyek.
//
// PENTING: teks di bawah adalah DRAFT yang kususun dari informasi yang pernah kamu ceritakan
// dan dari fokus proyek di spesifikasi. Periksa setiap bagian dan perbaiki sebelum publikasi.
// - Jangan masukkan nama klien, IP, ukuran server, kredensial, atau detail internal yang rahasia.
// - Kolom yang kosong ([]) tidak akan ditampilkan di halaman studi kasus.
// - `results` sengaja dikosongkan: isi hanya dengan hasil yang bisa diverifikasi.

export type VisualKind = 'iot' | 'grc' | 'pms' | 'career' | 'infra';

export interface Project {
  slug: string;
  no: string;
  title: string;
  summary: string;
  status?: string;
  visual: VisualKind;
  focus: string[];
  overview: string;
  problem: string;
  challenges: string[];
  solutions: string[];
  technologies: string[];
  contributions: string[];
  results: string[];
}

export const projects: Project[] = [
  {
    slug: 'blueye-monitoring-platform',
    no: '01',
    title: 'Blueye Monitoring Platform',
    summary:
      'A cloud-hosted IoT monitoring platform with a companion Android app, designed around a private AWS architecture.',
    visual: 'iot',
    focus: ['IoT Monitoring', 'AWS Infrastructure', 'Cloud Architecture', 'Backend Development', 'Application Integration'],
    overview:
      'Blueye connects distributed IoT devices to a central platform and a companion mobile app, so operations teams can follow device status and captured media from one place.',
    problem:
      'Device traffic and user-facing traffic had to be served reliably and securely, while internal services stayed off the public network.',
    challenges: [
      'Separating public web and API access from device connectivity.',
      'Keeping internal service-to-service traffic private.',
      'Storing photos, videos, and snapshots durably.',
      'Keeping the mobile app aligned with the web version, and releasing Android builds without manual steps.',
    ],
    solutions: [
      'An Application Load Balancer for public access and a Network Load Balancer for IoT device connections, with target groups, health checks, and SSL.',
      'Application services on EC2 instances with private addressing only.',
      'Amazon S3 as object storage for photos, videos, and snapshots.',
      'Docker-based deployment of the application services.',
      'A GitLab CI/CD pipeline with Fastlane that builds Android APKs on feature branches and delivers AABs to Google Play from the main branch.',
    ],
    technologies: ['AWS (ALB, NLB, EC2, S3)', 'Docker', 'Flutter', 'GitLab CI/CD', 'Fastlane'],
    contributions: [
      'Developed and maintained the Flutter Android app, which consumes a centralized API.',
      'Deployed the platform on AWS with Docker across three EC2 instances, including ALB, NLB, S3, and security groups.',
      'Configured target groups, health checks, and SSL on the load balancers.',
      'Managed the end-to-end mobile release process, from APK/AAB builds to Google Play publishing, and later automated it with a CI/CD pipeline.',
    ],
    results: ['Android builds and Google Play delivery are automated instead of being handled manually.'],
  },
  {
    slug: 'it-grc-ai-agent',
    no: '02',
    title: 'IT GRC AI Agent',
    summary: 'An AI-assisted agent that supports IT governance, risk management, and compliance work.',
    visual: 'grc',
    focus: ['IT Governance', 'Risk Management', 'Compliance', 'AI Automation'],
    overview:
      'This project applies AI automation to IT governance, risk, and compliance (GRC) workflows to reduce repetitive documentation effort.',
    problem:
      'GRC work involves recurring documentation, questionnaires, and control mapping that take significant time and are easy to make inconsistent.',
    challenges: [
      'Keeping AI-generated output accurate and traceable to policy and evidence.',
      'Protecting confidential information while using AI tooling.',
    ],
    solutions: [],
    technologies: ['AI Automation', 'IT GRC'],
    contributions: [],
    results: [],
  },
  {
    slug: 'internal-project-management-system',
    no: '03',
    title: 'Internal Project Management System',
    summary: 'A Laravel web application that brings project tracking into one containerized, easy-to-deploy system.',
    visual: 'pms',
    focus: ['Laravel Development', 'Docker', 'Deployment', 'Business Process Automation'],
    overview:
      'An internal web application for planning and tracking projects, built with Laravel and deployed as Docker containers.',
    problem: 'Project information needed a single, consistent place instead of being scattered across separate tools.',
    challenges: [
      'Modeling internal project workflows in a simple data model.',
      'Deploying consistently across environments.',
    ],
    solutions: [
      'A Laravel and MySQL application packaged with Docker.',
      'Deployment on on-premise Proxmox virtual machines, with Nginx handling public domain access.',
    ],
    technologies: ['Laravel', 'MySQL', 'Docker', 'Nginx', 'Proxmox'],
    contributions: [],
    results: [],
  },
  {
    slug: 'career-management-system',
    no: '04',
    title: 'Career Management System',
    summary: 'An internal web application that supports the recruitment workflow of the talent acquisition team.',
    visual: 'career',
    focus: ['Web Application Development', 'Laravel', 'Docker', 'Internal Business Solutions'],
    overview:
      'A Laravel web application that helps the talent acquisition team manage candidates and the recruitment process internally.',
    problem: 'Recruitment data and candidate progress needed a structured system instead of manual tracking.',
    challenges: ['Representing a multi-stage recruitment process clearly.', 'Delivering a reliable internal tool with simple deployment.'],
    solutions: ['A Laravel and MySQL application deployed as Docker containers on company infrastructure.'],
    technologies: ['Laravel', 'MySQL', 'Docker'],
    contributions: [
      'Built the backend of the Applicant Tracking System (ATS) with Laravel and MySQL for the Talent Acquisition team.',
      'Deployed and maintained the application.',
    ],
    results: [],
  },
  {
    slug: 'infrastructure-disaster-recovery',
    no: '05',
    title: 'Infrastructure & Disaster Recovery',
    summary: 'On-premise virtualized infrastructure on Proxmox, with a disaster recovery site currently being planned.',
    status: 'Ongoing',
    visual: 'infra',
    focus: ['Proxmox', 'Linux', 'Server Administration', 'Backup Strategy', 'Disaster Recovery'],
    overview:
      'Running internal applications on virtualized on-premise servers, and designing a disaster recovery center (DRC) on a dedicated server in a separate location.',
    problem: 'Business applications need to stay recoverable if the primary site becomes unavailable.',
    challenges: [
      'Choosing a backup and recovery approach that fits the available infrastructure.',
      'Keeping application deployments consistent and easy to restore.',
    ],
    solutions: [
      'Virtualized the on-premise environment with Proxmox, running one VM per application container.',
      'Designing a backup strategy and a DR site on a dedicated server (planning stage).',
    ],
    technologies: ['Proxmox', 'Linux', 'Docker', 'Nginx', 'Backup & Recovery'],
    contributions: [
      'Deploy and manage internal Laravel applications as Docker containers on Proxmox, with one dedicated VM per application for isolation.',
      'Configure and maintain Nginx as a reverse proxy that exposes internal applications to public domains, plus the supporting database service.',
      'Leading the design of the disaster recovery site.',
    ],
    results: [],
  },
];
