import pfp from "@/app/assets/images/pfp.jpg";
import starpayapp from "@/app/assets/images/starpay-app.png";
import newSpWebsite from "@/app/assets/images/new-sp-website.png";
import starpay from "@/app/assets/images/starpay-website.png";
import onyou from "@/app/assets/images/onyou.png";
import endotracker from "@/app/assets/images/endotracker.png";
import diabetes from "@/app/assets/images/diabetes.png";
import demolay from "@/app/assets/images/demolay.png";
import studybud from "@/app/assets/images/studybud.png";
import uxsoc from "@/app/assets/images/uxsoc.png";
import inventorymanagement from "@/app/assets/images/inventory-management.png";
import dlsuorghub from "@/app/assets/images/dlsu-org-hub.png";
import planningPoker from "@/app/assets/images/planning-poker.png";
import approvalsDashboard from "@/app/assets/images/approvals-dashboard.svg";
import sliver from "@/app/assets/images/sliver.svg";
import sliverLight from "@/app/assets/images/sliver-light.svg";
import inventoryDashboard from "@/app/assets/images/inventory-dashboard.svg";

export const personalInfo = {
  name: "Andrei Marin",
  title: "Product-minded Software Engineer",
  intro:
    "I hold a Bachelor of Science degree in Information Systems from De La Salle University. My passion lies in technology, with a strong focus on mobile and web development. I thrive on creating innovative solutions that drive impactful user experiences.",
  info: "I am currently taking up a Software Engineer II role at Starpay Corp. Feel free to explore my work or connect with me through my social media channels or email—I'd love to collaborate or discuss exciting opportunities!",
  email: "andreimarin1622@gmail.com",
  image: pfp,
  socials: [
    { url: "https://github.com/AndreiMarin15/", label: "GitHub" },
    { url: "https://www.linkedin.com/in/andrei-marin-6a338620a/", label: "LinkedIn" },
    { url: "https://www.instagram.com/andreimar.in/", label: "Instagram" },
    { url: "https://www.facebook.com/drei.marin/", label: "Facebook" },
  ],
};

export const experiences = [
  {
    company: "Starpay Corp",
    position: "Software Engineer II",
    date: "June 2025 - Present",
    type: "work",
  },
  {
    company: "Tolstoy",
    position: "Full Stack Developer",
    detail: "Delivered 20+ features across three fashion-brand products.",
    date: "February 2025 - May 2025",
    type: "work",
  },
  {
    company: "Control Flow Labs",
    position: "Full Stack Developer",
    detail: "Helped lead development of a customer-service dashboard handling 600+ daily live chats.",
    date: "April 2024 - February 2025",
    type: "work",
  },
  {
    company: "Baytech BPO",
    position: "Web Development Intern",
    date: "September 2023 - December 2023",
    type: "work",
  },
  {
    company: "DLSU HackerCup 2024",
    position: "3rd Place - Samsanne Tech: TikTuklas",
    date: "July 2024",
    type: "achievement",
  },
  {
    company: "De La Salle University",
    position: "BS Information Systems",
    date: "2021 - 2025",
    type: "education",
  },
  {
    company: "DLSU User Experience Society",
    position: "Development Lead",
    date: "October 2023 - January 2024",
    type: "leadership",
  },
  {
    company: "DLSU CSG",
    position: "Director for Student Services",
    date: "October 2021 - January 2024",
    type: "leadership",
  },
  {
    company: "La Salle Computer Society",
    position: "VP - Human Resource Development",
    date: "January 2023 - December 2024",
    type: "leadership",
  },
  {
    company: "DLSU USG - OSEC",
    position: "Executive for Web Development",
    date: "November 2021 - August 2022",
    type: "leadership",
  },
  {
    company: "Shopee",
    position: "Code League 2022 - Participant",
    date: "April 2022",
    type: "achievement",
  },
];

// Stable, readable anchors keep project links shareable from the home page.
export function projectAnchor(project) {
  return `project-${project.slug ?? project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
}

export function projectPath(project) {
  return `/projects/${projectAnchor(project).slice("project-".length)}`;
}

// Use descriptive public labels rather than internal product names.
export const enterpriseTitles = {
  requests: "Request & Approval Platform",
  assets: "Asset Management System",
};

// Keep the public Work view focused on recent, representative work.
export const curatedProjectTitles = [
  "Sliver",
  "Starpay App",
  "Starpay Website (Revamp)",
  enterpriseTitles.requests,
  enterpriseTitles.assets,
  "OnYou (with Tolstoy)",
];

export function isCuratedProject(project) {
  return curatedProjectTitles.includes(project.title);
}

export function projectIndexPath(project) {
  return `${isCuratedProject(project) ? "/experience" : "/archive"}#${projectAnchor(project)}`;
}

export const projects = [
  {
    title: "Sliver",
    slug: "sliver",
    description:
      "An open-source, native Android cover-screen launcher for the Galaxy Z Flip. Designed around one-handed app access with Favorites, A–Z navigation, customizable clocks and themes, while leaving the inner-screen launcher untouched. Built and iterated as a real daily-use product.",
    summary: "Open-source Android launcher for the Galaxy Z Flip cover screen, with one-handed app access, A–Z navigation and customizable clocks and themes",
    role: "Creator · Android Developer & Product Designer",
    image: sliver,
    lightImage: sliverLight,
    imageAlt: "Sliver product illustration showing the Galaxy Z Flip cover screen, favorites and alphabet navigation",
    technologies: ["Java", "Android SDK", "App Widgets", "RemoteViews"],
    github: "https://github.com/AndreiMarin15/Sliver",
    download: "https://github.com/AndreiMarin15/Sliver/releases",
    deployment: null,
    year: "2026",
    featured: true,
  },
  {
    title: "Starpay Website (Revamp)",
    description:
      "Rebuilt the Starpay corporate website from scratch in Next.js, replacing the legacy WordPress site. The rebuild replaced the legacy CMS with a maintainable modern web stack, with lower hosting and maintenance overhead.",
    summary: "Starpay corporate website rebuilt in Next.js, replacing the older WordPress site",
    role: "Fullstack Engineer",
    image: newSpWebsite,
    technologies: ["Next.js", "React", "Tailwind CSS", "Vercel"],
    github: null,
    deployment: "https://www.starpay.com.ph",
    year: "2025",
    featured: true,
  },
  {
  title: "Planning Poker",
  description: "Real-time agile estimation tool for sprint planning — teams join a room, vote on story points simultaneously, and reveal results together with live sync across all participants.",
    summary: "Real-time sprint estimation tool where teammates vote privately and reveal their story points together",
  role: "Lead Developer",
  image: planningPoker,
  technologies: ["Next.js", "React", "TypeScript", "Zustand", "Ably", "Upstash Redis", "Tailwind CSS"],
  github: "https://github.com/AndreiMarin15/planning-poker",
  deployment: "https://poker.storypoints.space/",
  year: "2026",
  featured: true,
  },
  {
    title: "Starpay App",
    description:
      "Contributed to the native iOS and Android wallet apps, building and refining everyday transaction flows and account experiences across Swift and Kotlin.",
    summary: "Contributed to native iOS and Android wallet apps serving 1M+ users, focusing on payments, transaction flows and account experiences",
    role: "Software Engineer II · Mobile",
    image: starpayapp,
    imagePresentation: "phone",
    imageAlt: "Original Starpay wallet home screen displayed in a phone frame",
    technologies: ["Swift", "Kotlin", "Java", "Instapay"],
    github: null,
    deployment: "https://www.starpay.com.ph/create-account/",
    year: "2025",
    featured: true,
  },
  {
    title: "OnYou (with Tolstoy)",
    description:
      "AI-driven personal recommendations and digital wardrobe management product. Contributed to frontend and backend development, API integration, and UX enhancements.",
    summary: "AI-powered personal recommendations and digital wardrobe management",
    role: "Fullstack Engineer",
    image: onyou,
    technologies: ["React", "Node.js", "Cube Cloud", "AWS"],
    github: null,
    deployment: "https://www.onyou.ai/",
    year: "2025",
    featured: true,
  },
  {
  title: enterpriseTitles.requests,
  slug: "request-approval-platform",
  description: "Enterprise approval workflow platform replacing paper requests with multi-level approval chains, role-based access, and real-time notifications.",
    summary: "Employees submit requests, track each approval and get notified when the status changes.",
  role: "Lead / Full-Stack Developer",
  image: approvalsDashboard,
  imageAlt: "Request management dashboard recreated with entirely fictional sample data",
  imageCaption: "Recreated dashboard · Fictional data only",
  technologies: ["Next.js", "Go", "Gin", "PostgreSQL", "TanStack Query", "Zustand", "shadcn/ui", "JWT Auth", "WebSockets"],
  github: null,
  deployment: null,
  year: "2026",
  featured: true,
  },
  {
    title: enterpriseTitles.assets,
    slug: "asset-management-system",
    description:
      "Took end-to-end ownership of a company-wide asset and inventory management platform. It covers hardware, software, equipment, and other asset categories. When new assets are registered, relevant teams such as IT and Finance receive notifications to complete their respective technical or financial information. Role-based access, an asset overview dashboard, activity tracking, and generated QR codes let employees scan and view their asset details.",
    summary: "IT and Finance maintain a shared inventory. Employees scan QR codes to look up their assigned assets.",
    role: "Lead / Full-Stack Developer",
    image: inventoryDashboard,
    imageAlt: "Asset management dashboard recreated with entirely fictional sample data",
    imageCaption: "Recreated dashboard · Fictional data only",
    technologies: ["Asset management", "Role-based access", "QR codes", "Notifications"],
    github: null,
    deployment: null,
    year: "2026",
    featured: true,
  },
  {
    title: "Endotracker",
    description:
      "An EHR system designed for Endocrinologists in the Philippines. Features data sharing, health monitoring, doctor referrals, and FHIR interoperability.",
    summary: "Electronic health record system for endocrinologists in the Philippines, with health monitoring, referrals and FHIR-based record sharing",
    role: "Fullstack Developer",
    image: endotracker,
    technologies: ["Next.js", "Supabase", "FHIR", "Vercel"],
    github: "https://github.com/AndreiMarin15/capstone",
    deployment: "https://capstone-cap2224.vercel.app/",
    year: "2024",
    featured: false,
  },
  {
    title: "Heart Disease Risk Prediction",
    description:
      "Predicts heart disease risk using Gemini API with the Framingham Heart Study prompt. Helps users become more aware of health risks.",
    summary: "Health awareness project exploring heart disease risk estimates using Gemini and the Framingham Heart Study",
    role: "Fullstack Developer",
    image: diabetes,
    technologies: ["Next.js", "Gemini", "TypeScript"],
    github: "https://github.com/AndreiMarin15/heart-disease-risk-prediction",
    deployment: null,
    year: "2024",
    featured: false,
  },
  {
    title: "Starpay Website (WordPress)",
    description:
      "The original Starpay Corp corporate website built on WordPress, later replaced by the Next.js revamp.",
    summary: "Original Starpay corporate website built on WordPress",
    role: "Fullstack Engineer",
    image: starpay,
    technologies: ["WordPress"],
    github: null,
    deployment: null,
    year: "2024",
    featured: false,
  },
  {
    title: "Demolay ManSys",
    description:
      "Management system for a client organization — handles members, events, and organizational operations.",
    summary: "Management system for an organization’s members, events and day-to-day operations",
    role: "Fullstack Developer",
    image: demolay,
    technologies: ["React", "Node.js", "MongoDB"],
    github: "https://github.com/AndreiMarin15/Demolay-ManSys-ISANDE2",
    deployment: null,
    year: "2023",
    featured: false,
  },
  {
    title: "DLSU Study Bud",
    description:
      "Mobile app helping students manage their time and tasks, built with Kotlin and Firebase.",
    summary: "Mobile app for students to manage their time and tasks",
    role: "Backend Developer",
    image: studybud,
    technologies: ["Kotlin", "Firebase Firestore", "Firebase Auth"],
    github: "https://github.com/AndreiMarin15/StudyBud",
    deployment: null,
    year: "2023",
    featured: false,
  },
  {
    title: "UXSOC-Taft Website",
    description:
      "Organization introduction website with application functionality for DLSU and CSB students.",
    summary: "Website for DLSU and CSB students to discover the User Experience Society and apply to join",
    role: "Fullstack Developer",
    image: uxsoc,
    technologies: ["Next.js", "Notion API"],
    github: null,
    deployment: "https://uxsocietytaft.org",
    year: "2023",
    featured: false,
  },
  {
    title: "Restaurant Inventory Management",
    description:
      "Full-stack inventory system for restaurant operations — manages inventory, sales, and tracking.",
    summary: "Inventory and sales tracking system for restaurant operations",
    role: "Backend Developer",
    image: inventorymanagement,
    technologies: ["Handlebars", "MongoDB", "Node.js", "Express"],
    github: "https://github.com/AndreiMarin15/ITISDEV-Inventory-Management",
    deployment: null,
    year: "2022",
    featured: false,
  },
  {
    title: "DLSU Organization Hub",
    description:
      "Social media platform for DLSU Organizations — connecting students with orgs, announcements, and events.",
    summary: "Campus social platform connecting DLSU students with organizations, announcements and events",
    role: "Backend Developer",
    image: dlsuorghub,
    technologies: ["Handlebars", "MongoDB", "Node.js", "Express"],
    github: "https://github.com/AndreiMarin15/dlsu-organization-hub",
    deployment: null,
    year: "2022",
    featured: false,
  },
];

export const skills = {
  languages: [
    "Javascript", "Typescript", "Dart", "Swift", "Java",
    "Kotlin", "PHP", "Python", "Go", "C", "Cpp",
  ],
  frameworks: [
    "NextJS", "React", "VueJS", "Flutter", "NodeJS",
    "ExpressJS", "SwiftUI", "UIKit", "Jetpack Compose", "Bun", "npm", "yarn",
  ],
  design: [
    "tailwind", "bootstrap", "Figma", "materialui",
    "styledcomponents", "ps", "Postman",
  ],
  databases: [
    "MongoDB", "Firebase", "Supabase", "Postgresql",
    "MySQL", "SQLite", "Notion", "Prisma",
  ],
  ai: [
    "AI-assisted software engineering", "Agentic coding workflows",
    "Prompt and context engineering", "AI-assisted code review and testing",
  ],
  devTools: [
    "Docker", "Vercel", "Git", "Github", "Gitlab",
    "VSCode", "AndroidStudio", "Idea", "Discord", "Notion",
  ],
};
