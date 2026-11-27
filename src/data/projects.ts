// Studi kasus proyek.
//
// PENTING: teks di bawah adalah DRAFT yang kususun dari informasi yang pernah kamu ceritakan
// dan dari fokus proyek di spesifikasi. Periksa setiap bagian dan perbaiki sebelum publikasi.
// - Jangan masukkan nama klien, IP, ukuran server, kredensial, atau detail internal yang rahasia.
// - Kolom yang kosong ([]) tidak akan ditampilkan di halaman studi kasus.
// - `results` sengaja dikosongkan: isi hanya dengan hasil yang bisa diverifikasi.

export type VisualKind =
  | "iot"
  | "grc"
  | "pms"
  | "career"
  | "infra"
  | "deploy"
  | "locker";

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
    slug: "blueye-monitoring-platform",
    no: "01",
    title: "Blueye Monitoring Platform",
    summary:
      "A cloud-hosted IoT monitoring platform with a companion Android app, designed around a private AWS architecture.",
    visual: "iot",
    focus: [
      "IoT Monitoring",
      "AWS Infrastructure",
      "Cloud Architecture",
      "Backend Development",
      "Application Integration",
    ],
    overview:
      "Blueye connects distributed IoT devices to a central platform and a companion mobile app, so operations teams can follow device status and captured media from one place.",
    problem:
      "Device traffic and user-facing traffic had to be served reliably and securely, while internal services stayed off the public network.",
    challenges: [
      "Separating public web and API access from device connectivity.",
      "Keeping internal service-to-service traffic private.",
      "Storing photos, videos, and snapshots durably.",
      "Keeping the mobile app aligned with the web version, and releasing Android builds without manual steps.",
    ],
    solutions: [
      "An Application Load Balancer for public access and a Network Load Balancer for IoT device connections, with target groups, health checks, and SSL.",
      "Application services on EC2 instances with private addressing only.",
      "Amazon S3 as object storage for photos, videos, and snapshots.",
      "Docker-based deployment of the application services.",
      "A GitLab CI/CD pipeline with Fastlane that builds Android APKs on feature branches and delivers AABs to Google Play from the main branch.",
    ],
    technologies: [
      "AWS (ALB, NLB, EC2, S3)",
      "Docker",
      "Flutter",
      "GitLab CI/CD",
      "Fastlane",
    ],
    contributions: [
      "Developed and maintained the Flutter Android app, which consumes a centralized API.",
      "Deployed the platform on AWS with Docker across three EC2 instances, including ALB, NLB, S3, and security groups.",
      "Configured target groups, health checks, and SSL on the load balancers.",
      "Managed the end-to-end mobile release process, from APK/AAB builds to Google Play publishing, and later automated it with a CI/CD pipeline.",
    ],
    results: [
      "Android builds and Google Play delivery are automated instead of being handled manually.",
    ],
  },
  {
    slug: "internal-project-management-system",
    no: "02",
    title: "Internal Project Management System",
    summary:
      "A Laravel web application that brings project tracking into one containerized, easy-to-deploy system.",
    visual: "pms",
    focus: [
      "Laravel Development",
      "Docker",
      "Deployment",
      "Business Process Automation",
    ],
    overview:
      "An internal web application for planning and tracking projects, built with Laravel and deployed as Docker containers.",
    problem:
      "Project information needed a single, consistent place instead of being scattered across separate tools.",
    challenges: [
      "Modeling internal project workflows in a simple data model.",
      "Deploying consistently across environments.",
    ],
    solutions: [
      "A Laravel and MySQL application packaged with Docker.",
      "Deployment on on-premise Proxmox virtual machines, with Nginx handling public domain access.",
    ],
    technologies: ["Laravel", "MySQL", "Docker", "Nginx", "Proxmox"],
    contributions: [],
    results: [],
  },
  {
    slug: "career-management-system",
    no: "03",
    title: "Career Management System",
    summary:
      "An internal web application that supports the recruitment workflow of the talent acquisition team.",
    visual: "career",
    focus: [
      "Web Application Development",
      "Laravel",
      "Docker",
      "Internal Business Solutions",
    ],
    overview:
      "A Laravel web application that helps the talent acquisition team manage candidates and the recruitment process internally.",
    problem:
      "Recruitment data and candidate progress needed a structured system instead of manual tracking.",
    challenges: [
      "Representing a multi-stage recruitment process clearly.",
      "Delivering a reliable internal tool with simple deployment.",
    ],
    solutions: [
      "A Laravel and MySQL application deployed as Docker containers on company infrastructure.",
    ],
    technologies: ["Laravel", "MySQL", "Docker"],
    contributions: [
      "Built the backend of the Applicant Tracking System (ATS) with Laravel and MySQL for the Talent Acquisition team.",
      "Deployed and maintained the application.",
    ],
    results: [],
  },
  {
    slug: "infrastructure-disaster-recovery",
    no: "04",
    title: "Infrastructure & Disaster Recovery",
    summary:
      "On-premise virtualized infrastructure on Proxmox, with a disaster recovery site currently being planned.",
    status: "Ongoing",
    visual: "infra",
    focus: [
      "Proxmox",
      "Linux",
      "Server Administration",
      "Backup Strategy",
      "Disaster Recovery",
    ],
    overview:
      "Running internal applications on virtualized on-premise servers, and designing a disaster recovery center (DRC) on a dedicated server in a separate location.",
    problem:
      "Business applications need to stay recoverable if the primary site becomes unavailable.",
    challenges: [
      "Choosing a backup and recovery approach that fits the available infrastructure.",
      "Keeping application deployments consistent and easy to restore.",
    ],
    solutions: [
      "Virtualized the on-premise environment with Proxmox, running one VM per application container.",
      "Designing a backup strategy and a DR site on a dedicated server (planning stage).",
    ],
    technologies: ["Proxmox", "Linux", "Docker", "Nginx", "Backup & Recovery"],
    contributions: [
      "Deploy and manage internal Laravel applications as Docker containers on Proxmox, with one dedicated VM per application for isolation.",
      "Configure and maintain Nginx as a reverse proxy that exposes internal applications to public domains, plus the supporting database service.",
      "Leading the design of the disaster recovery site.",
    ],
    results: [],
  },
  {
    slug: "test-management-deployment-banking",
    no: "05",
    title: "Project Management App Deployment for a Banking Client",
    summary:
      "Hands-on deployment support of a project management application for a bank's testing team, running on Docker on an on-premise RHEL server.",
    visual: "deploy",
    focus: [
      "Deployment",
      "Docker",
      "Linux (RHEL)",
      "On-Premise Infrastructure",
    ],
    overview:
      "Provided deployment support for a project management application used by the testing team of a banking client, hosted on the client's on-premise infrastructure.",
    problem: "",
    challenges: [
      "Deploying within a banking client's on-premise environment and its constraints.",
    ],
    solutions: [
      "Containerized the application with Docker on a Red Hat Enterprise Linux (RHEL) server.",
    ],
    technologies: ["Docker", "Red Hat Enterprise Linux (RHEL)"],
    contributions: [
      "Assisted and guided the application deployment on the client's on-premise server.",
    ],
    results: [],
  },
  {
    slug: "smart-locker-iot-deployment",
    no: "06",
    title: "Smart Locker IoT Installation & Deployment",
    summary:
      "On-site installation of smart locker IoT devices and deployment of their application for an insurance client.",
    visual: "locker",
    focus: [
      "IoT",
      "On-Site Installation",
      "Docker",
      "On-Premise Infrastructure",
      "Arduino IDE",
    ],
    overview:
      "Installed smart locker IoT devices at an insurance company and deployed the supporting application on the client's on-premise Windows server.",
    problem: "",
    challenges: [
      "Bringing physical IoT devices and their software together in the client's on-premise environment.",
    ],
    solutions: [
      "Deployed the application with Docker on an on-premise Windows server.",
    ],
    technologies: ["Docker", "Windows Server", "IoT Devices"],
    contributions: [
      "Installed the smart locker devices on site.",
      "Deployed the supporting application with Docker.",
    ],
    results: [],
  },
];
