export interface CaseStudy {
  id: string;
  number: string;
  title: string;
  tagline: string;
  category: string;
  status: "Project" | "Active Repository";
  overview: string;
  problem: string;
  solution: string;
  keyContributions: string[];
  techStack: {
    core: string[];
    architecture: string;
  };
  image?: string;
  metrics?: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface PhilosophyStep {
  step: string;
  title: string;
  sub: string;
  description: string;
  deliverable: string;
}

export const PERSONAL_INFO = {
  name: "Yash Murariya",
  title: "Passionate Full-Stack Engineer and AI Builder",
  headlineDisplay: "BUILDING WHAT'S NEXT.",
  tagline: "Building digital experiences and intelligent systems.",
  shortBio:
    "I'm a first-year B.Tech AI student and developer, building practical web applications and AI-powered tools.",
  location: "Jaipur, India",
  timezone: "IST (UTC+05:30)",
  status: "Available for new projects & collaborations",
  email: "yashmurariya18@gmail.com",
  socials: {
    github: "https://github.com/yashmurariya-droid",
    linkedin: "https://www.linkedin.com/in/yash-murariya-411982446",
    email: "mailto:yashmurariya18@gmail.com",
  },
  narrativeStory: {
    hook: "Code is the foundation. Purpose is the outcome.",
    statement:
      "I am a first-year B.Tech student in Artificial Intelligence and an independent developer passionate about building practical software and grounded intelligent systems.",
    paragraphs: [
      "Since starting with Python in 2022, I've gradually explored how software and modern AI can solve practical problems—from building an assistant for small retail stores (RosyBud) to building retrieval pipelines that answer questions with direct citations (Nivaran).",
      "I believe in honest engineering: writing clean code, understanding the fundamentals, and focusing on user utility rather than artificial hype. Whether working with Python, Flask, or Next.js, my goal is to build reliable, purposeful tools that make a real difference.",
    ],
    ambition:
      "Focused on strengthening my foundations in computer science and applying machine learning to real-world applications.",
  },
};

export const PHILOSOPHY_STEPS: PhilosophyStep[] = [
  {
    step: "01",
    title: "UNDERSTAND",
    sub: "Deconstruct Core Requirements",
    description:
      "Analyze the user problem, data flow, and constraints before writing code. Strip away unnecessary complexity to focus on what actually matters.",
    deliverable: "Problem Outline & User Flow",
  },
  {
    step: "02",
    title: "PLAN",
    sub: "Architect Modular Systems",
    description:
      "Design clean component boundaries, predictable state, and clear data models. Choose straightforward tools suited to the project.",
    deliverable: "System Plan & Schemas",
  },
  {
    step: "03",
    title: "BUILD",
    sub: "Focused Implementation",
    description:
      "Build with clean TypeScript, modern web frameworks, and structured APIs. Prioritize readable code, responsive UI, and maintainable structure.",
    deliverable: "Working Codebase & Features",
  },
  {
    step: "04",
    title: "TEST",
    sub: "Edge Cases & Reliability",
    description:
      "Validate user flows, handle errors gracefully, and check responsiveness across devices. Ensure features behave reliably under unexpected inputs.",
    deliverable: "Functional Testing & Verification",
  },
  {
    step: "05",
    title: "IMPROVE",
    sub: "Iterative Refinement",
    description:
      "Refine ergonomics, optimize performance bottlenecks, and iterate on features based on practical usage and feedback.",
    deliverable: "Refined Experience & Features",
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "rosybud",
    number: "01",
    title: "RosyBud",
    tagline: "Retail Assistant & Kirana Store Management Tool",
    category: "Retail Intelligence & Multimodal AI",
    status: "Project",
    overview:
      "A retail store management tool combining an offline-friendly conversational assistant, camera-based shelf onboarding, and point-of-sale stock tracking.",
    problem:
      "Small Kirana store owners face tedious manual inventory entry, unexpected stockouts, and unrecorded customer credit (Khata), with limited technical tools adapted to regional languages.",
    solution:
      "Built a four-part retail workflow: photo-to-inventory shelf detection, a multilingual conversational assistant (Hinglish/Hindi/English) connected to SQLite ledgers, a point-of-sale checkout screen, and store health alerts.",
    keyContributions: [
      "Built shelf photo-to-inventory pipeline with candidate detection and barcode association",
      "Created multilingual conversational assistant (Hindi, Hinglish, English) grounded in SQLite sales and customer credit records",
      "Implemented responsive POS checkout interface with barcode lookup and stock synchronization",
      "Added store health summaries with low-stock alerts and customer payment reminders",
    ],
    techStack: {
      core: ["Python (Flask)", "SQLite", "Computer Vision", "Tailwind CSS"],
      architecture: "Modular REST Endpoints, SQLite Ledger Storage, Heuristic Language Handling",
    },
    image: "/images/projects/rosybud-preview.png",
    githubUrl: "https://github.com/yashmurariya-droid/RosyBud",
    liveUrl: "https://github.com/yashmurariya-droid/RosyBud",
  },
  {
    id: "nivaran",
    number: "02",
    title: "Nivaran",
    tagline: "Policy & Scholarship Grievance Assistance Engine",
    category: "Grounded RAG & Document Intelligence",
    status: "Active Repository",
    overview:
      "A Retrieval-Augmented Generation (RAG) assistant designed to parse official scholarship guidelines and assist students with grievance resolution through clear source citations.",
    problem:
      "Complex bureaucratic scholarship guidelines confuse applicants, while general-purpose AI models can generate misleading advice without verifiable source citations.",
    solution:
      "Built a RAG workflow using Flask, ChromaDB vector search, Google GenAI embeddings, and PyMuPDF document extraction to ground answers directly in official policy documents.",
    keyContributions: [
      "Built document extraction and chunking pipeline with PyMuPDF for policy PDFs",
      "Implemented semantic search using ChromaDB and Google Gemini embedding models",
      "Designed prompt guardrails that enforce direct citations from source documents",
      "Integrated AES-GCM encryption for storing grievance submission state securely",
    ],
    techStack: {
      core: ["Python (Flask 3.1)", "ChromaDB", "Google GenAI SDK", "PyMuPDF", "Cryptography"],
      architecture: "Vector Search Indexing, Grounded Prompt Synthesis, AES-GCM State Encryption",
    },
    image: "/images/projects/nivaran-preview.png",
    githubUrl: "https://github.com/yashmurariya-droid/Nivaran",
    liveUrl: "https://github.com/yashmurariya-droid/Nivaran",
  },
  {
    id: "brandboost",
    number: "03",
    title: "BrandBoost",
    tagline: "AI Campaign Studio & Multi-Channel Content Generator",
    category: "AI Marketing & Generation Engine",
    status: "Active Repository",
    overview:
      "An AI-assisted campaign studio designed to generate coordinated multi-channel marketing drafts from a single brand brief.",
    problem:
      "Small businesses and creators spend significant time writing and reformatting promotional messaging across social channels and messaging apps.",
    solution:
      "Built a Campaign Studio with Python (Flask) and Google GenAI SDK, featuring dynamic model fallback handling, structured JSON parsing, and preview templates for social and messaging formats.",
    keyContributions: [
      "Implemented multi-model fallback chain (Gemini 3.8 Flash to lighter variants) to maintain reliability",
      "Built JSON sanitization pipeline to extract and validate structured campaign deliverables",
      "Generated cross-channel drafts: primary headlines, Instagram captions, hashtag sets, and WhatsApp broadcasts",
      "Created offline demonstration mode allowing full workflow exploration without external API calls",
    ],
    techStack: {
      core: ["Python (Flask)", "Google GenAI SDK", "Gemini 3.8 Flash", "JavaScript", "CSS3"],
      architecture: "Model Fallback Flow, Structured JSON Validation, Modular REST Endpoints",
    },
    image: "/images/projects/brandboost-preview.png",
    githubUrl: "https://github.com/yashmurariya-droid/BrandBoost",
    liveUrl: "https://github.com/yashmurariya-droid/BrandBoost",
  },
];

export const SKILL_CATEGORIES = [
  {
    title: "AI & Data-Driven Tools",
    description: "Building contextual applications and integrating AI models into workflows",
    skills: [
      { name: "RAG Workflows", focus: "Document Search & Citations" },
      { name: "LLM Integration", focus: "Prompting & Structured Output" },
      { name: "Vector Indexing", focus: "ChromaDB & Embeddings" },
      { name: "Automation Scripts", focus: "Data Extraction & Task Automation" },
    ],
  },
  {
    title: "Frontend Development",
    description: "Creating responsive, clean, and interactive web interfaces",
    skills: [
      { name: "Next.js & React", focus: "Component Architecture & Routing" },
      { name: "TypeScript", focus: "Type Safety & Maintainable Code" },
      { name: "Tailwind CSS", focus: "Responsive Layouts & Design Tokens" },
      { name: "Interactive Motion", focus: "GSAP & Canvas Visuals" },
    ],
  },
  {
    title: "Backend & Systems",
    description: "Developing APIs, database models, and server-side logic",
    skills: [
      { name: "Python & Flask", focus: "Web Services & Scripting" },
      { name: "SQLite & Relational Data", focus: "Data Modeling & Transactions" },
      { name: "REST API Design", focus: "Modular Client-Server Endpoints" },
      { name: "Git & GitHub", focus: "Version Control & Project Workflows" },
    ],
  },
];

export const JOURNEY_MILESTONES = [
  {
    year: "2022",
    period: "The Beginning",
    title: "First Lines of Code",
    role: "Curious Beginner",
    description:
      "Started learning programming fundamentals with Python, focusing on core logic, algorithmic thinking, and simple automation scripts that sparked my interest in software development.",
    tags: ["Python Basics", "Logic & Algorithms", "Automation Scripts"],
  },
  {
    year: "2023 – 2025",
    period: "Learning & Building",
    title: "Web Development & Practical Projects",
    role: "Self-Directed Learner & Builder",
    description:
      "Expanded from scripting into building interactive web applications. Explored modern JavaScript, React, Tailwind CSS, REST APIs, and version control through hands-on project creation.",
    tags: ["JavaScript", "React", "Tailwind CSS", "REST APIs", "Git"],
  },
  {
    year: "2026 – PRESENT",
    period: "AI Studies & Development",
    title: "B.Tech AI Studies & Applied Systems",
    role: "B.Tech in Artificial Intelligence (First Year)",
    description:
      "First-year B.Tech student in Artificial Intelligence, applying academic concepts to practical software projects. Actively developing RosyBud (retail assistant), Nivaran (grounded RAG with source citations), and BrandBoost (AI campaign generator).",
    tags: ["B.Tech AI (1st Year)", "Grounded RAG", "Computer Vision", "Python & Flask", "Next.js"],
  },
];