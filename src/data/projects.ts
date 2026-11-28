import type { Project } from "@/types/project";

/**
 * Project content model for listing + detail pages.
 * Planned/learning items must not be presented as completed production work.
 * Only include githubUrl/demoUrl values that are real and public.
 * MoD project details stay high-level and non-confidential.
 */
export const projects: Project[] = [
  {
    id: "estbyaan",
    slug: "estbyaan-enterprise-survey-platform",
    title: "Estbyaan – Enterprise Survey Platform",
    shortDescription:
      "Government enterprise survey back-office platform with low-code survey design, configurable workflows and practical AI.",
    description:
      "Professional project at Core42 – DGE delivering the Estbyaan Survey Backoffice Platform with a five-member team. Covers Survey Builder, Back Office and Process Manager with Clean Architecture/CQRS, Oracle-backed services and AI capabilities for document extraction and survey generation assistance.",
    category: "Enterprise Applications",
    status: "professional",
    statusLabel: "Professional / current employer project",
    technologies: [
      "Angular 21",
      "ASP.NET Core 10",
      "Oracle",
      "Clean Architecture",
      "CQRS",
      "JWT",
      "CI/CD",
      "AI document reader",
      "AI chatbot",
      "NLP",
    ],
    modules: [
      "Survey Builder",
      "Back Office",
      "Process Manager",
      "Field Data Collection",
    ],
    responsibilities: [
      "End-to-end ownership across Survey Builder, Back Office and Process Manager",
      "Low-code survey designer for business-user authoring",
      "Configurable Approve / Return / Reject workflows without a third-party BPM for every change",
      "Sample allocation, role assignment, IAM administration and audit trails",
      "AI document and identity-data extraction from images, PDFs and Excel",
      "Generative AI survey-building assistance into structured survey JSON",
    ],
    features: [
      "Low-code survey authoring and lifecycle management",
      "Configurable multi-stage business-process workflows",
      "Back-office operations, sample allocation and communications support",
      "AI document intelligence for reduced manual data entry",
      "Survey chatbot / generative survey JSON from mixed inputs",
      "Reported 60–70% reduction in survey delivery effort via low-code automation",
    ],
    featured: true,
    thumbnailSrc: "/images/projects/estbyaan-placeholder.svg",
    thumbnailAlt: "Abstract placeholder for Estbyaan enterprise survey platform",
  },
  {
    id: "tajeed",
    slug: "tajeed-enterprise-platform",
    title: "Tajeed",
    shortDescription:
      "Ministry of Defense enterprise application delivered with Angular, ASP.NET Core and SQL Server under technical leadership.",
    description:
      "Professional project associated with the Ministry of Defense engagement. High-level public description only: full-stack delivery with offshore leadership, modular architecture and secure REST APIs. No confidential defence internals are published.",
    category: "Enterprise Applications",
    status: "professional",
    statusLabel: "Professional / previous employer project",
    technologies: [
      "Angular 19",
      "ASP.NET Core 8",
      "Microservices",
      "SQL Server 2022",
      "REST APIs",
    ],
    responsibilities: [
      "Full Stack Developer with Lead for an approximately 8-member team context",
      "Modular enterprise solution and microservices-oriented design",
      "Secure REST API and CRUD delivery with authentication and validation controls",
      "Coding governance, sprint discipline and delivery quality",
    ],
    features: [
      "Enterprise full-stack delivery on Angular 19 and ASP.NET Core 8",
      "SQL Server 2022 data platform",
      "Microservices-oriented modular architecture",
      "Reported performance and API delivery outcomes attributed at employer level where applicable",
    ],
    featured: true,
    thumbnailSrc: "/images/projects/tajeed-placeholder.svg",
    thumbnailAlt: "Abstract placeholder for Tajeed enterprise platform",
  },
  {
    id: "rawaje",
    slug: "rawaje-web-platform",
    title: "Rawaje",
    shortDescription:
      "Ministry of Defense web platform using Next.js, React, Node.js and mixed SQL/NoSQL data stores.",
    description:
      "Professional project associated with the Ministry of Defense engagement. High-level public description only: modern web stack delivery with leadership support. No confidential defence internals are published.",
    category: "Enterprise Applications",
    status: "professional",
    statusLabel: "Professional / previous employer project",
    technologies: [
      "Next.js 16",
      "React 19",
      "Node.js",
      "Express.js",
      "SQL Server 2022",
      "MongoDB",
    ],
    responsibilities: [
      "Full Stack Developer with Lead for an approximately 4-member team context",
      "Frontend/backend integration across Next.js and Node.js services",
      "Relational and document data integration patterns",
      "Delivery coordination alongside architecture and quality practices",
    ],
    features: [
      "Modern React/Next.js application surface",
      "Node.js / Express service layer",
      "SQL Server and MongoDB data stores",
      "Enterprise delivery under MoD engagement (non-confidential summary only)",
    ],
    featured: true,
    thumbnailSrc: "/images/projects/rawaje-placeholder.svg",
    thumbnailAlt: "Abstract placeholder for Rawaje web platform",
  },
  {
    id: "ai-chatbot-ecommerce",
    slug: "ai-chatbot-ecommerce",
    title: "AI Chatbot – E-Commerce",
    shortDescription:
      "Learning project exploring FAQ, document RAG, MCP tools and database-assisted chatbot answers.",
    description:
      "Implementation/learning project combining Angular, .NET, SQL Server, RAG, MCP and Ollama to demonstrate how enterprise apps can add grounded AI assistants.",
    category: "AI Applications",
    status: "learning",
    statusLabel: "Learning / implementation project",
    technologies: [
      "Angular 21",
      ".NET 10",
      "SQL Server",
      "RAG",
      "MCP",
      "Ollama",
    ],
    responsibilities: [
      "Chatbot integration architecture",
      "RAG pipeline experimentation",
      "MCP tool wiring concepts",
    ],
    features: [
      "FAQ question answering",
      "Document-based answers",
      "Application knowledge responses",
      "Database question answering",
      "AI chatbot integration patterns",
    ],
    featured: true,
    thumbnailSrc: "/images/projects/ai-chatbot-placeholder.svg",
    thumbnailAlt: "Abstract placeholder for AI ecommerce chatbot project",
  },
  {
    id: "jobpilot-ai",
    slug: "jobpilot-ai",
    title: "JobPilot AI",
    shortDescription:
      "Planned AI assistant for job discovery, matching, tracking and recruitment workflow support.",
    description:
      "In-development concept for AI-assisted job search and application tracking. Features listed here are planned until implementation is verified.",
    category: "AI Applications",
    status: "planned",
    statusLabel: "Planned / in development",
    technologies: ["AI Assistants", ".NET", "Web UI"],
    responsibilities: ["Product/architecture planning"],
    features: [
      "Job discovery (planned)",
      "Job matching (planned)",
      "Job tracking (planned)",
      "Company information (planned)",
      "Recruitment workflow assistance (planned)",
      "Application status management (planned)",
      "AI-assisted recommendations (planned)",
    ],
    featured: true,
    thumbnailSrc: "/images/projects/jobpilot-placeholder.svg",
    thumbnailAlt: "Abstract placeholder for JobPilot AI planned project",
  },
  {
    id: "scripts-auto-dotnet",
    slug: "scripts-auto-dotnetcore",
    title: "Scripts_Auto_DotNetCore",
    shortDescription:
      "Reusable .NET Clean Architecture scaffolding tool that accelerates project setup.",
    description:
      "Developer tooling to generate Clean Architecture project structures and reusable development scaffolding for faster kickoff.",
    category: "Developer Tools",
    status: "completed",
    statusLabel: "Developer tool",
    technologies: ["C#", ".NET", "Clean Architecture", "Templates"],
    responsibilities: [
      "Automated project generation",
      "Clean Architecture templates",
      "Reusable development structure",
    ],
    features: [
      "Automated project generation",
      "Clean Architecture templates",
      "Reusable development structure",
      "Developer productivity improvement",
    ],
    githubUrl: "https://github.com/SheikGH/Scripts_Auto_DotNetCore",
    featured: true,
    thumbnailSrc: "/images/projects/scripts-auto-placeholder.svg",
    thumbnailAlt: "Abstract placeholder for .NET scaffolding tool",
  },
  {
    id: "sms",
    slug: "student-management-system",
    title: "Student Management System",
    shortDescription:
      "Full-stack learning application with ASP.NET Core Web API and React frontend.",
    description:
      "Enterprise-style learning project demonstrating frontend/backend integration using ASP.NET Core Web API, React and SQL Server.",
    category: "Learning Projects",
    status: "learning",
    statusLabel: "Enterprise / learning application",
    technologies: ["ASP.NET Core Web API", "React", "SQL Server"],
    responsibilities: [
      "Backend API development",
      "React frontend integration",
      "CRUD and application workflows",
    ],
    features: [
      "Web API backend",
      "React frontend",
      "SQL Server data store",
      "Frontend/backend integration approach",
    ],
    githubUrls: [
      "https://github.com/SheikGH/SMS_Asp.NetCore_WebAPI_Backend",
      "https://github.com/SheikGH/SMS_React_Frontend",
    ],
    featured: false,
    thumbnailSrc: "/images/projects/sms-placeholder.svg",
    thumbnailAlt: "Abstract placeholder for Student Management System",
  },
];

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
