import type { Project } from "@/types/project";

/**
 * Project content model for listing + detail pages.
 * Planned/learning items must not be presented as completed production work.
 * Only include githubUrl/demoUrl values that are real and public.
 */
export const projects: Project[] = [
  {
    id: "estbyaan",
    slug: "estbyaan-enterprise-survey-platform",
    title: "Estbyaan – Enterprise Survey Platform",
    shortDescription:
      "Enterprise survey platform spanning survey design, back office, process management and field data collection.",
    description:
      "Professional project at Core42 – DGE delivering a government enterprise survey platform. Focus areas include API architecture, Clean Architecture/CQRS microservices patterns, and carefully scoped AI integration initiatives.",
    category: "Enterprise Applications",
    status: "professional",
    statusLabel: "Professional / current employer project",
    technologies: [
      "Angular",
      "ASP.NET Core",
      "Oracle",
      "Microservices",
      "Clean Architecture",
      "CQRS",
      "API Gateway",
    ],
    modules: [
      "Survey Builder",
      "Back Office",
      "Process Manager",
      "Field Data Collection",
    ],
    responsibilities: [
      "Enterprise application development",
      "API architecture",
      "Frontend and backend integration",
      "Technical design",
      "Workflow implementation",
      "AI integration initiatives",
    ],
    features: [
      "Survey authoring and lifecycle management",
      "Back-office operations",
      "Process orchestration",
      "Field data collection workflows",
      "AI initiatives: document extraction, survey chatbot, NLP, data interpretation (initiative/development status)",
    ],
    featured: true,
    thumbnailSrc: "/images/projects/estbyaan-placeholder.svg",
    thumbnailAlt: "Abstract placeholder for Estbyaan enterprise survey platform",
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
