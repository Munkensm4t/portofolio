// Informasi umum situs. Kolom bertanda TODO harus kamu ganti sebelum dipublikasikan.

export const site = {
  name: "Alif Daffa",
  fullName: "Alif Daffa Apriansyah",
  logo: "ALIF.DAFFA.APRIANSYAH",
  title: "Senior IT Officer",
  location: "Indonesia",
  url: "https://alifdaffa.dev", // TODO: samakan dengan `site` di astro.config.mjs
  email: "daffalifapr@gmail.com",
  linkedin: "https://www.linkedin.com/in/alif-daffa-apriansyah-a13b59199/",
  github: "https://github.com/Munkensm4t", // TODO
  resume: "/resume.pdf", // TODO: taruh file CV di public/resume.pdf
  description:
    "Alif Daffa is a Senior IT Officer specializing in IT Infrastructure, Cloud Computing, DevOps, and Application Development. Based in Indonesia and open to global opportunities.",
  keywords: [
    "IT Infrastructure",
    "DevOps",
    "Cloud Computing",
    "AWS",
    "Docker",
    "Proxmox",
    "IT Governance",
    "Automation",
    "Laravel",
  ],
};

export const nav = [
  { label: "Work", href: "/#work", id: "work" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Expertise", href: "/#expertise", id: "expertise" },
  { label: "Experience", href: "/#experience", id: "experience" },
  { label: "Contact", href: "/#contact", id: "contact" },
];

export const aboutHighlights = [
  "Senior IT Officer leading IT Application & Development and IT Operations & Support",
  "Hands-on infrastructure: Proxmox, Docker, Nginx, AWS, and Microsoft 365 / Entra ID",
  "Containerized deployments: one dedicated VM per application for isolation",
  "Application development with Laravel, Flutter, and REST APIs",
  "Process automation with Power Automate, and IT governance guidelines",
  "Open to international opportunities in infrastructure, DevOps, and cloud",
];

export const expertise = [
  {
    no: "01",
    title: "Infrastructure & Systems",
    items: [
      "Linux",
      "Red Hat",
      "Proxmox VE",
      "Windows",
      "IIS",
      "Networking",
      "Server Administration",
    ],
  },
  {
    no: "02",
    title: "Cloud & DevOps",
    items: [
      "AWS (EC2, ALB, NLB, S3)",
      "Docker",
      "Docker Compose",
      "Nginx",
      "CI/CD",
      "Git",
      "GitHub Actions",
    ],
  },
  {
    no: "03",
    title: "Application Development",
    items: [
      "PHP 8",
      "Laravel 12",
      "Flutter",
      "Python",
      "Astro",
      "MySQL",
      "REST API",
    ],
  },
  {
    no: "04",
    title: "IT Operations & Governance",
    items: [
      "IT Support (L2/L3)",
      "Microsoft 365 & Entra ID",
      "Exchange Online",
      "Power Automate",
      "IT Governance",
      "IT GRC",
      "ITSM",
      "Risk Management",
    ],
  },
];
