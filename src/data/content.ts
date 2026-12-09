// All portfolio copy lives here. Source: Sunil Kukka's resume.
// Any value containing "REPLACE" is a placeholder; the UI shows it as "link pending" instead of a broken link.

export const profile = {
  name: "Sunil Kukka",
  role: "Full Stack Developer",
  tagline: "MERN & TypeScript | Backend Development | AI Integration",
  location: "Hyderabad, India",
  email: "saisunilkukka@gmail.com",
  phone: "+91 96036 46873",
  github: "https://github.com/saisunilk/",
  linkedin: "https://www.linkedin.com/in/sunilkukka/",
  resume: "/Sunil_Kukka_Resume.pdf",
};

export const navItems = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Contact", id: "contact" },
];

export const about = {
  paragraphs: [
    "I build full stack web applications with React, Node.js, Express and TypeScript, backed by MongoDB or PostgreSQL. My focus is the backend: REST APIs, authentication, data modelling and getting projects deployed.",
    "I also build AI-powered products. Papertrail, my PDF assistant, chunks documents, creates Gemini embeddings, stores them in PostgreSQL with pgvector and answers questions through a retrieval-augmented generation pipeline.",
    "Most recently I worked as a Full Stack Developer Intern at QCecuring Technologies, building backend features for a certificate lifecycle management platform.",
  ],
  education: { school: "CMR Technical Campus, Hyderabad", degree: "B.Tech, Computer Science and Engineering", years: "2020 – 2024" },
};

export const skillGroups = [
  { title: "Programming languages", items: ["JavaScript", "TypeScript", "Python", "C++", "SQL"] },
  { title: "Frontend", items: ["React.js", "HTML5", "CSS3", "Tailwind CSS"] },
  { title: "Backend", items: ["Node.js", "Express.js", "RESTful APIs", "Axios"] },
  { title: "Databases & ORM", items: ["PostgreSQL", "MongoDB", "Prisma ORM", "Mongoose", "pgvector"] },
  { title: "AI & generative AI", items: ["Google Gemini API", "LLM integration", "RAG", "Text embeddings", "Semantic search", "Vector search", "Prompt engineering"] },
  { title: "Authentication & security", items: ["JWT", "bcrypt", "Authentication & authorization"] },
  { title: "Tools & deployment", items: ["Git", "GitHub", "Postman", "VS Code", "Vercel", "Render"] },
];

export const experience = [
  {
    company: "QCecuring Technologies",
    title: "Full Stack Developer Intern",
    dates: "Nov 2025 – Feb 2026",
    location: "Remote",
    points: [
      "Built backend features with Node.js, Express.js, MongoDB and REST APIs for a cryptographic certificate lifecycle management platform.",
      "Integrated and evaluated the Step-CA and XIPKI certificate authorities for secure certificate issuance workflows.",
      "Worked with PKI, SSL/TLS, X.509 standards and certificate lifecycle management concepts.",
      "Refactored backend routes to improve code organisation, maintainability and execution efficiency.",
    ],
    tech: ["Node.js", "Express.js", "MongoDB", "REST APIs", "Step-CA", "XIPKI", "PKI", "X.509"],
  },
  {
    company: "Healing Fields Foundation",
    title: "MIS Trainee",
    dates: "Mar 2025 – Aug 2025",
    location: "Hyderabad, India",
    points: [
      "Automated MIS reports and dashboards, improving reporting efficiency by approximately 40%.",
      "Streamlined data collection, monitored KPIs and presented performance insights to support data-driven decisions.",
    ],
    tech: ["MIS reporting", "Dashboards", "KPI tracking"],
  },
];

export interface Project {
  name: string;
  problem: string;
  description: string;
  features: string[];
  stack: string[];
  github: string;
  live: string;
  image?: string; // e.g. "/projects/papertrail.png" placed in /public/projects
}

export const projects: Project[] = [
  {
    name: "Papertrail",
    problem: "Finding answers inside long PDFs is slow.",
    description: "An AI PDF assistant. Upload a document, then ask questions and get answers grounded in its content.",
    features: [
      "PDF upload, text extraction and chunking",
      "Gemini embeddings stored in PostgreSQL with pgvector",
      "RAG pipeline using vector similarity search",
      "JWT authentication and per-user document management",
      "Conversation history",
    ],
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL", "Prisma", "Gemini", "pgvector"],
    github: "https://github.com/saisunilk/Papertrail",
    live: "https://papertrail-alpha-five.vercel.app/login",
    image: "/projects/paper-trail.png",
  },
  {
    name: "AI Chat Application",
    problem: "A chatbot needs persistent history and secure per-user access to be useful beyond a demo.",
    description: "A full stack AI chatbot built on the MERN stack with the Gemini API, deployed to production.",
    features: [
      "Multiple conversations with persistent chat history",
      "AI-generated conversation titles",
      "JWT authentication, bcrypt hashing and conversation-level authorization",
      "Zod validation, rate limiting and centralized error handling",
    ],
    stack: ["React", "Node.js", "Express.js", "MongoDB", "Gemini API", "JWT", "Zod"],
    github: "https://github.com/saisunilk/ai-chat",
    live: "https://ai-chat-silk-five.vercel.app/login",
    image: "/projects/ai-chat.png",
  },
  {
    name: "QuickChat",
    problem: "Messaging needs to feel instant, without refreshing or polling.",
    description: "A real-time messaging app for one-to-one conversations, deployed on Render.",
    features: [
      "Instant one-to-one messaging with Socket.IO",
      "JWT authentication and REST APIs for users and chats",
      "Responsive React and Tailwind CSS interface",
    ],
    stack: ["React", "Node.js", "Express.js", "Socket.IO", "MongoDB", "JWT", "Tailwind CSS"],
    github: "https://github.com/saisunilk/Quick-chat",
    live: "https://quick-chat-beta-six.vercel.app/login",
    image: "/projects/quick-chat.png",
  },
];

export const approach = [
  { title: "Full stack applications", text: "React frontends connected to Node and Express backends, built and deployed end to end." },
  { title: "REST API design", text: "Structured routes, validation and centralized error handling, refactored for maintainability." },
  { title: "Database integration", text: "MongoDB with Mongoose and PostgreSQL with Prisma, including vector storage with pgvector." },
  { title: "Authentication & authorization", text: "JWT sessions, bcrypt password hashing and per-user access to conversations and documents." },
  { title: "AI API integration", text: "Gemini-powered chat, generated titles and prompt engineering inside real applications." },
  { title: "RAG & semantic search", text: "Chunking, embeddings and vector similarity search that ground answers in user documents." },
];

export const isPlaceholder = (url: string) => url.includes("REPLACE");
