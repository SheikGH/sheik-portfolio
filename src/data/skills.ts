import type { SkillCategory, SkillItem } from "@/types/skill";

export const skillCategories: SkillCategory[] = [
  {
    id: "backend",
    label: "Backend Development",
    description: "Enterprise APIs and .NET application services.",
  },
  {
    id: "frontend",
    label: "Frontend Development",
    description: "Modern web UIs with Angular, React and Next.js.",
  },
  {
    id: "architecture",
    label: "Architecture",
    description: "Patterns for scalable, maintainable enterprise systems.",
  },
  {
    id: "database",
    label: "Databases",
    description: "Relational design, ORMs and query optimization.",
  },
  {
    id: "ai",
    label: "AI & Innovation",
    description:
      "Applied AI for enterprise apps — learning and implementing, not research science.",
  },
  {
    id: "devops",
    label: "DevOps & Tools",
    description: "Source control, delivery tooling and developer productivity.",
  },
];

export const skills: SkillItem[] = [
  // Backend
  {
    id: "csharp",
    name: "C#",
    description: "Primary language for enterprise backend development.",
    categoryId: "backend",
    featured: true,
  },
  {
    id: "aspnet-core",
    name: "ASP.NET Core",
    description: "Building secure, high-performance web applications and services.",
    categoryId: "backend",
    featured: true,
  },
  {
    id: "web-api",
    name: "ASP.NET Core Web API",
    description: "RESTful service design and API delivery.",
    categoryId: "backend",
    featured: true,
  },
  {
    id: "ef-core",
    name: "Entity Framework Core",
    description: "Data access and mapping for SQL Server and Oracle workloads.",
    categoryId: "backend",
  },
  {
    id: "linq",
    name: "LINQ",
    description: "Expressive querying across in-memory and database sources.",
    categoryId: "backend",
  },
  {
    id: "rest",
    name: "REST APIs",
    description: "Contract-first, resource-oriented API design.",
    categoryId: "backend",
    featured: true,
  },
  {
    id: "mediatr",
    name: "MediatR",
    description: "In-process messaging for CQRS-style application flows.",
    categoryId: "backend",
  },
  {
    id: "cqrs-backend",
    name: "CQRS",
    description: "Separating read and write models for clarity and scale.",
    categoryId: "backend",
  },
  {
    id: "nodejs",
    name: "Node.js",
    description: "JavaScript runtime for APIs and backend services.",
    categoryId: "backend",
  },
  {
    id: "express",
    name: "Express.js",
    description: "Lightweight Node.js API and middleware frameworks.",
    categoryId: "backend",
  },
  {
    id: "dapper",
    name: "Dapper",
    description: "High-performance micro-ORM for .NET data access.",
    categoryId: "backend",
  },
  {
    id: "python",
    name: "Python",
    description: "Scripting and supporting services used alongside .NET delivery.",
    categoryId: "backend",
  },

  // Frontend
  {
    id: "angular",
    name: "Angular",
    description: "Enterprise SPA development and component architecture.",
    categoryId: "frontend",
    featured: true,
  },
  {
    id: "typescript",
    name: "TypeScript",
    description: "Typed JavaScript for safer large-scale frontends.",
    categoryId: "frontend",
    featured: true,
  },
  {
    id: "javascript",
    name: "JavaScript",
    description: "Core language of the modern web platform.",
    categoryId: "frontend",
  },
  {
    id: "react",
    name: "React",
    description: "Component-driven UI development.",
    categoryId: "frontend",
    featured: true,
  },
  {
    id: "nextjs",
    name: "Next.js",
    description: "App Router sites and static export deployments.",
    categoryId: "frontend",
  },
  {
    id: "html5",
    name: "HTML5",
    description: "Semantic markup and accessible document structure.",
    categoryId: "frontend",
  },
  {
    id: "css3",
    name: "CSS3",
    description: "Responsive layout and visual design.",
    categoryId: "frontend",
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    description: "Utility-first styling for consistent UI systems.",
    categoryId: "frontend",
  },
  {
    id: "bootstrap",
    name: "Bootstrap",
    description: "Rapid UI scaffolding for enterprise screens.",
    categoryId: "frontend",
  },
  {
    id: "redux",
    name: "Redux",
    description: "Predictable state management for React applications.",
    categoryId: "frontend",
  },
  {
    id: "scss",
    name: "SCSS",
    description: "Structured styling with variables, nesting and reuse.",
    categoryId: "frontend",
  },

  // Architecture
  {
    id: "microservices",
    name: "Microservices Architecture",
    description: "Decomposing systems into independently deployable services.",
    categoryId: "architecture",
    featured: true,
  },
  {
    id: "clean-architecture",
    name: "Clean Architecture",
    description: "Dependency rules that protect domain logic.",
    categoryId: "architecture",
    featured: true,
  },
  {
    id: "ddd",
    name: "Domain-Driven Design fundamentals",
    description: "Modeling complex business domains with clear boundaries.",
    categoryId: "architecture",
  },
  {
    id: "cqrs-arch",
    name: "CQRS",
    description: "Command/query separation at the architectural level.",
    categoryId: "architecture",
  },
  {
    id: "repository",
    name: "Repository Pattern",
    description: "Abstracting persistence for testability and clarity.",
    categoryId: "architecture",
  },
  {
    id: "di",
    name: "Dependency Injection",
    description: "Composable, testable service lifetimes.",
    categoryId: "architecture",
  },
  {
    id: "api-gateway",
    name: "API Gateway",
    description: "Edge routing and cross-cutting concerns for APIs.",
    categoryId: "architecture",
  },
  {
    id: "solid",
    name: "SOLID Principles",
    description: "Maintainable object-oriented design practices.",
    categoryId: "architecture",
  },
  {
    id: "enterprise-design",
    name: "Enterprise Application Design",
    description: "Structuring large systems for longevity and change.",
    categoryId: "architecture",
    featured: true,
  },

  // Database
  {
    id: "sql-server",
    name: "SQL Server",
    description: "Relational design and T-SQL for enterprise data.",
    categoryId: "database",
    featured: true,
  },
  {
    id: "oracle",
    name: "Oracle",
    description: "Enterprise database development and integration.",
    categoryId: "database",
    featured: true,
  },
  {
    id: "ef-core-db",
    name: "Entity Framework Core",
    description: "ORM mapping and migrations for relational stores.",
    categoryId: "database",
  },
  {
    id: "db-design",
    name: "Database Design",
    description: "Normalization, constraints and data modeling.",
    categoryId: "database",
  },
  {
    id: "query-opt",
    name: "Query Optimization",
    description: "Improving query plans and reducing latency.",
    categoryId: "database",
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    description: "Relational database used in public-sector and web platforms.",
    categoryId: "database",
  },
  {
    id: "mongodb",
    name: "MongoDB",
    description: "Document store for flexible application data models.",
    categoryId: "database",
  },

  // AI
  {
    id: "gen-ai",
    name: "Generative AI fundamentals",
    description: "Practical LLM usage for product features.",
    categoryId: "ai",
    featured: true,
  },
  {
    id: "rag",
    name: "Retrieval-Augmented Generation (RAG)",
    description: "Grounding answers in documents and knowledge bases.",
    categoryId: "ai",
    featured: true,
  },
  {
    id: "mcp",
    name: "Model Context Protocol (MCP)",
    description: "Tooling and context protocols for AI agents.",
    categoryId: "ai",
  },
  {
    id: "nlp",
    name: "NLP fundamentals",
    description: "Language understanding concepts, including Arabic-English transcription support.",
    categoryId: "ai",
  },
  {
    id: "doc-intelligence",
    name: "AI Document Intelligence",
    description: "Extracting structured data from images, PDFs and Excel for enterprise workflows.",
    categoryId: "ai",
    featured: true,
  },
  {
    id: "chatbot",
    name: "AI Chatbot Integration",
    description: "Embedding assistants into enterprise workflows and survey tooling.",
    categoryId: "ai",
    featured: true,
  },
  {
    id: "ollama",
    name: "Ollama",
    description: "Local model experimentation for learning projects.",
    categoryId: "ai",
  },
  {
    id: "ai-assisted-dev",
    name: "AI-Assisted Development",
    description: "Using AI to accelerate scaffolding, reviews and delivery.",
    categoryId: "ai",
    featured: true,
  },
  {
    id: "cursor-ai",
    name: "Cursor AI",
    description: "AI-native editor workflows for faster implementation.",
    categoryId: "ai",
  },
  {
    id: "copilot",
    name: "GitHub Copilot",
    description: "Pair-programming assistance inside the IDE.",
    categoryId: "ai",
  },
  {
    id: "claude",
    name: "Claude",
    description: "LLM assistance for design, coding and documentation.",
    categoryId: "ai",
  },

  // DevOps
  {
    id: "git",
    name: "Git",
    description: "Branching, reviews and collaborative source control.",
    categoryId: "devops",
    featured: true,
  },
  {
    id: "github",
    name: "GitHub",
    description: "Repositories, pull requests and project hosting.",
    categoryId: "devops",
    featured: true,
  },
  {
    id: "docker",
    name: "Docker fundamentals",
    description: "Container basics for consistent environments.",
    categoryId: "devops",
  },
  {
    id: "cicd",
    name: "CI/CD",
    description: "Automated build and deployment pipelines.",
    categoryId: "devops",
  },
  {
    id: "azure-exposure",
    name: "Azure exposure",
    description: "Cloud platform familiarity for enterprise delivery contexts.",
    categoryId: "devops",
  },
  {
    id: "openshift",
    name: "OpenShift exposure",
    description: "Familiarity with enterprise container platforms.",
    categoryId: "devops",
  },
  {
    id: "kafka-exposure",
    name: "Kafka / RabbitMQ exposure",
    description: "Messaging platform familiarity for distributed application flows.",
    categoryId: "devops",
  },
  {
    id: "swagger",
    name: "Swagger",
    description: "API documentation and contract exploration.",
    categoryId: "devops",
  },
  {
    id: "postman",
    name: "Postman",
    description: "API testing and collaboration.",
    categoryId: "devops",
  },
  {
    id: "visual-studio",
    name: "Visual Studio",
    description: "Primary .NET IDE for enterprise development.",
    categoryId: "devops",
  },
  {
    id: "vscode",
    name: "VS Code",
    description: "Lightweight editor for web and cross-stack work.",
    categoryId: "devops",
  },
  {
    id: "cursor-tool",
    name: "Cursor AI",
    description: "AI-assisted coding environment.",
    categoryId: "devops",
  },
];

export function getSkillsByCategory(categoryId: SkillCategory["id"]): SkillItem[] {
  return skills.filter((skill) => skill.categoryId === categoryId);
}

export function getFeaturedSkills(limit = 12): SkillItem[] {
  return skills.filter((skill) => skill.featured).slice(0, limit);
}
