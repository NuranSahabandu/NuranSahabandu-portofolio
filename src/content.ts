export const profile = {
  name: "Nuran Sahabandu",
  role: "Software engineering undergraduate and full-stack developer, focused on DevOps.",
  email: "sahabandunuran1@gmail.com",
  phone: "+94 76 866 0480",
  phoneHref: "tel:+94768660480",
  github: "https://github.com/NuranSahabandu",
  linkedin: "https://www.linkedin.com/in/nuran-sahabandu-24816a317",
  cv: "/Nuran-Sahabandu_CV.pdf",
} as const;

export interface Certification {
  name: string;
  issuer: string;
  issued: string;
  url?: string;
}

/**
 * Newest first. All are course completion certificates, and the section says so.
 * AWS Cloud Practitioner Essentials is the course, not the Certified Cloud Practitioner exam.
 * The section and its navigation link stay hidden while this list is empty.
 */
export const certifications: Certification[] = [
  {
    name: "Kubernetes for the Absolute Beginners – Hands-on",
    issuer: "Udemy",
    issued: "Dec 2026",
    url: "https://www.udemy.com/certificate/UC-7be67880-5a0a-409e-8a9d-ef4492d00bdf/",
  },
  {
    name: "DevOps Pre-Requisite Course",
    issuer: "KodeKloud",
    issued: "Dec 2026",
    url: "https://kodekloud.com/courses/devops-pre-requisite-course?certificate_id=c5de9976-4583-48bf-82a7-292f6b233767",
  },
  {
    name: "AWS Cloud Practitioner Essentials",
    issuer: "Amazon Web Services",
    issued: "Nov 2026",
  },
  {
    name: "Claude Code 101",
    issuer: "Anthropic",
    issued: "May 2026",
    url: "https://verify.skilljar.com/c/ic83ewe9zsqi",
  },
  {
    name: "Claude 101",
    issuer: "Anthropic",
    issued: "Apr 2026",
    url: "https://verify.skilljar.com/c/byh7eyziwdow",
  },
  {
    name: "AI/ML Engineer Stage-1",
    issuer: "SLIIT",
    issued: "Aug 2025",
    url: "https://code.sliit.org/certificates/knl0cw0uyp",
  },
  {
    name: "Programming Foundations: Object-Oriented Design",
    issuer: "LinkedIn",
    issued: "Jan 2025",
  },
];

export const experience = [
  {
    role: "Software Engineering Intern",
    company: "Space IT Labs",
    summary:
      "Full-stack web and mobile development, including deploying some of the apps. For example, I deployed a Next.js project to a Hostinger VPS with Docker Compose and Caddy.",
  },
];

export const skills = [
  { label: "Languages", items: ["JavaScript", "TypeScript", "Python", "Java"] },
  { label: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "HTML/CSS"] },
  { label: "Mobile", items: ["React Native"] },
  { label: "Backend", items: ["Node.js", "Express", "Spring Boot"] },
  { label: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB"] },
  { label: "DevOps", items: ["Docker", "Kubernetes", "GitHub Actions", "Git", "AWS", "Linux", "Nginx", "Caddy", "Docker Swarm", "VirtualBox"] },
  { label: "Tools", items: ["Postman"] },
];

export const about = {
  bio: "Building things with code, and getting them running. Full-stack, mobile, AI — whatever the problem needs, with a focus on DevOps. Currently 3rd year at SLIIT.",
  facts: [
    { label: "University", value: "SLIIT" },
    { label: "Year", value: "3rd" },
    { label: "Focus", value: "Full-Stack + DevOps" },
  ],
  learning: ["Kubernetes", "AWS", "Linux", "Networking"],
};

export interface Project {
  title: string;
  description: string;
  tech: string[];
  githubUrl: string;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    title: "CampusSpace AI",
    description:
      "Campus room and equipment booking. AI agents draft proposals and Facilities Officers approve them. GitHub Actions builds and tests every pull request. A university group project.",
    tech: ["ASP.NET Core", "LangGraph", "React", "Flutter", "PostgreSQL", "GitHub Actions", "Docker"],
    githubUrl: "https://github.com/NuranSahabandu/campusspace-ai",
    liveUrl: "https://campusspace-ai.vercel.app",
  },
  {
    title: "K8S-Demo",
    description:
      "A minimal Kubernetes demo: a ready-made Node.js web app image backed by MongoDB, deployed to a local minikube cluster.",
    tech: ["Kubernetes", "minikube", "MongoDB"],
    githubUrl: "https://github.com/NuranSahabandu/k8s-demo",
  },
  {
    title: "Mini Order System",
    description:
      "A small microservices system built for learning, with an API gateway, a database per service and event-driven notifications, all started together with Docker Compose.",
    tech: ["Node.js", "PostgreSQL", "RabbitMQ", "Docker Compose"],
    githubUrl: "https://github.com/NuranSahabandu/mini-order-system-micoservice",
  },
  {
    title: "Gesture Mouse",
    description:
      "Control your mouse with hand gestures, using real-time hand tracking and computer vision to map gestures to cursor movement and clicks.",
    tech: ["Python", "MediaPipe", "OpenCV"],
    githubUrl: "https://github.com/NuranSahabandu/gesture-mouse",
  },
  {
    title: "RAG-pdf-ingest",
    description:
      "A Retrieval-Augmented Generation app for querying PDFs, using event-driven background jobs to ingest documents, embed them, and answer questions grounded in their content.",
    tech: ["FastAPI", "Inngest", "Qdrant", "Google Gemini", "Streamlit", "Python"],
    githubUrl: "https://github.com/NuranSahabandu/pdf-rag-inngest",
  },
  {
    title: "node-quiz-cli",
    description:
      "A Node.js CLI quiz app where users answer multiple-choice questions in the terminal. Published on npm and runnable with `npx nuran-quiz-cli@latest`.",
    tech: ["Node.js", "JavaScript", "npm", "CLI"],
    githubUrl: "https://github.com/NuranSahabandu/node-quiz-cli",
  },
  {
    title: "Workout Buddy",
    description:
      "A full-stack workout tracker with JWT authentication, bcrypt password hashing, per-user CRUD operations, and React Context API for state management.",
    tech: ["MongoDB", "Express", "React", "Node.js", "JWT", "bcrypt"],
    githubUrl: "https://github.com/NuranSahabandu/workout-buddy-mern",
    liveUrl: "https://workout-buddy-mern-six.vercel.app",
  },
  {
    title: "Shelfie App",
    description:
      "A React Native reading list app for tracking books, built with Expo Router for navigation and Appwrite as the backend.",
    tech: ["React Native", "Expo Router", "Appwrite", "JavaScript"],
    githubUrl: "https://github.com/NuranSahabandu/Shelfie-App",
  },
];
