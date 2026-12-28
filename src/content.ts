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

export type StationId =
  | "git"
  | "github-actions"
  | "docker"
  | "nginx"
  | "docker-swarm"
  | "kubernetes"
  | "linux"
  | "virtualbox";

export type Line = "main" | "checks" | "traffic" | "machines";

export interface Station {
  id: StationId;
  name: string;
  line: Line;
  explains: string;
  /** Only what the linked repository's own files show. */
  usedIn?: { text: string; repo: string; href: string };
}

/** In the order a change meets them. */
export const stations: Station[] = [
  {
    id: "git",
    name: "Git",
    line: "main",
    explains:
      "Every change starts on its own branch. It is reviewed there and merged into main once it is ready.",
  },
  {
    id: "github-actions",
    name: "GitHub Actions",
    line: "checks",
    explains:
      "While the branch is open, a workflow builds the code and runs its tests, so a broken change is caught before it is merged.",
    usedIn: {
      text: "Separate backend, agent, web and mobile jobs run on every pull request to main.",
      repo: "CampusSpace AI",
      href: "https://github.com/NuranSahabandu/campusspace-ai/blob/main/.github/workflows/ci.yml",
    },
  },
  {
    id: "docker",
    name: "Docker",
    line: "main",
    explains:
      "The merged code is packed into an image with everything it needs, so it runs the same way on a laptop and on a server.",
    usedIn: {
      text: "One Compose file starts a gateway, three services, two databases and a message broker.",
      repo: "Mini Order System",
      href: "https://github.com/NuranSahabandu/mini-order-system-micoservice",
    },
  },
  {
    id: "nginx",
    name: "Nginx",
    line: "traffic",
    explains:
      "One front door for many containers. It reads each request and passes it to the service that should answer.",
  },
  {
    id: "docker-swarm",
    name: "Docker Swarm",
    line: "traffic",
    explains:
      "Docker's own way to run a set of services across machines, with several copies of the ones that need them.",
  },
  {
    id: "kubernetes",
    name: "Kubernetes",
    line: "main",
    explains:
      "Files describe what should be running. The cluster keeps matching them, and replaces a container when it stops.",
    usedIn: {
      text: "A web app and MongoDB on a local minikube cluster, with Deployments, Services, a ConfigMap and a Secret.",
      repo: "K8S-Demo",
      href: "https://github.com/NuranSahabandu/k8s-demo",
    },
  },
  {
    id: "linux",
    name: "Linux",
    line: "machines",
    explains:
      "The system underneath it all. Containers rely on the Linux kernel, and most servers and build runners use it too.",
  },
  {
    id: "virtualbox",
    name: "VirtualBox",
    line: "machines",
    explains:
      "A whole Linux machine inside a laptop: a safe place to set up a server, break it and start again.",
  },
];

export interface Certification {
  name: string;
  issuer: string;
  issued: string;
  url?: string;
}

/**
 * All three are course completion certificates, and the section says so.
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
  {
    label: "DevOps",
    items: ["Docker", "Kubernetes", "GitHub Actions", "AWS", "Git", "Linux", "Nginx", "Caddy", "Docker Swarm", "VirtualBox"],
  },
  { label: "Languages", items: ["JavaScript", "TypeScript", "Python", "Java"] },
  { label: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "HTML/CSS"] },
  { label: "Mobile", items: ["React Native"] },
  { label: "Backend", items: ["Node.js", "Express", "Spring Boot"] },
  { label: "AI / ML", items: ["TensorFlow", "scikit-learn", "Pandas", "NumPy"] },
  { label: "Tools", items: ["Postman", "MySQL", "MongoDB"] },
];

export const about = {
  bio: "Building things with code. Full-stack, mobile, AI — whatever the problem needs. Currently 3rd year at SLIIT.",
  facts: [
    { label: "University", value: "SLIIT" },
    { label: "Year", value: "3rd" },
    { label: "Focus", value: "Full-Stack + DevOps" },
  ],
  learning: ["Next.js 16", "MERN Stack", "React Native + Expo", "Machine Learning", "Java + Spring Boot"],
};

export type ProjectType = "web" | "mobile" | "ai" | "devops";

export interface Project {
  title: string;
  description: string;
  tech: string[];
  type: ProjectType;
  githubUrl: string;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    title: "CampusSpace AI",
    description:
      "Campus room and equipment booking. AI agents draft proposals and Facilities Officers approve them. A university group project.",
    tech: ["ASP.NET Core", "LangGraph", "React", "Flutter", "PostgreSQL", "GitHub Actions", "Docker"],
    type: "devops",
    githubUrl: "https://github.com/NuranSahabandu/campusspace-ai",
    liveUrl: "https://campusspace-ai.vercel.app",
  },
  {
    title: "K8S-Demo",
    description:
      "A minimal Kubernetes demo: a ready-made Node.js web app image backed by MongoDB, deployed to a local minikube cluster.",
    tech: ["Kubernetes", "minikube", "MongoDB"],
    type: "devops",
    githubUrl: "https://github.com/NuranSahabandu/k8s-demo",
  },
  {
    title: "Mini Order System",
    description:
      "A small microservices system built for learning, with an API gateway, a database per service and event-driven notifications.",
    tech: ["Node.js", "PostgreSQL", "RabbitMQ", "Docker Compose"],
    type: "devops",
    githubUrl: "https://github.com/NuranSahabandu/mini-order-system-micoservice",
  },
  {
    title: "RAG-pdf-ingest",
    description:
      "A Retrieval-Augmented Generation app for querying PDFs, using event-driven background jobs to ingest documents, embed them, and answer questions grounded in their content.",
    tech: ["FastAPI", "Inngest", "Qdrant", "Google Gemini", "Streamlit", "Python"],
    type: "ai",
    githubUrl: "https://github.com/NuranSahabandu/pdf-rag-inngest",
  },
  {
    title: "node-quiz-cli",
    description:
      "A Node.js CLI quiz app where users answer multiple-choice questions in the terminal. Published on npm and runnable with `npx nuran-quiz-cli@latest`.",
    tech: ["Node.js", "JavaScript", "npm", "CLI"],
    type: "web",
    githubUrl: "https://github.com/NuranSahabandu/node-quiz-cli",
  },
  {
    title: "Gesture Mouse",
    description:
      "Control your mouse with hand gestures, using real-time hand tracking and computer vision to map gestures to cursor movement and clicks.",
    tech: ["Python", "MediaPipe", "OpenCV"],
    type: "ai",
    githubUrl: "https://github.com/NuranSahabandu/gesture-mouse",
  },
  {
    title: "Workout Buddy",
    description:
      "A full-stack workout tracker with JWT authentication, bcrypt password hashing, per-user CRUD operations, and React Context API for state management.",
    tech: ["MongoDB", "Express", "React", "Node.js", "JWT", "bcrypt"],
    type: "web",
    githubUrl: "https://github.com/NuranSahabandu/workout-buddy-mern",
    liveUrl: "https://workout-buddy-mern-six.vercel.app",
  },
  {
    title: "Shelfie App",
    description:
      "A React Native reading list app for tracking books, built with Expo Router for navigation and Appwrite as the backend.",
    tech: ["React Native", "Expo Router", "Appwrite", "JavaScript"],
    type: "mobile",
    githubUrl: "https://github.com/NuranSahabandu/Shelfie-App",
  },
];
