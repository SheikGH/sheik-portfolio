import type { ExperienceEntry } from "@/types/experience";

/**
 * Employment history synced from CV (Sheik_Abdul_Khadar.docx).
 * Ordered newest → oldest via sortOrder.
 */
export const experienceEntries: ExperienceEntry[] = [
  {
    id: "core42",
    organization: "Core42 – DGE",
    role: "Full Stack Developer",
    location: "Abu Dhabi, UAE",
    startDate: "August 2026",
    endDate: "Present",
    employmentStatus: "current",
    datesVerified: true,
    summary:
      "End-to-end ownership of the Estbyaan Survey Backoffice Platform with a 5-member team, combining enterprise back-office delivery, low-code survey automation and practical AI capabilities.",
    responsibilities: [
      "Own delivery across Survey Builder, Back Office and Process Manager modules.",
      "Build a low-code survey designer so business users can create and update surveys with less developer dependency.",
      "Design configurable business-process workflows without a third-party workflow engine for every change.",
      "Deliver multi-stage Approve / Return / Reject flows, sample allocation, role assignment, IAM administration, audit trails and communications support.",
      "Implement AI-based document and identity-data extraction from images, PDFs and Excel to reduce manual entry.",
      "Develop generative AI survey-building assistance that can turn mixed inputs into structured survey JSON.",
    ],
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
    achievements: [
      "Reported 60–70% reduction in survey delivery effort through low-code survey automation.",
      "Reported ~50% reduction in process-change turnaround via configurable workflows.",
      "Applied AI-assisted engineering for scaffolding, refactoring and defect resolution (~40% reported time savings).",
    ],
    projectAssociation: "Estbyaan – Enterprise Survey Platform",
    sortOrder: 1,
  },
  {
    id: "mod",
    organization: "Ministry of Defense",
    role: "Full Stack Developer with Lead",
    location: "Abu Dhabi, UAE",
    startDate: "August 2025",
    endDate: "March 2026",
    employmentStatus: "previous",
    datesVerified: true,
    summary:
      "Led offshore teams and delivered scalable enterprise solutions for defence applications, including the Tajeed and Rawaje initiatives, with strong focus on architecture, APIs and delivery quality.",
    responsibilities: [
      "Lead offshore development teams of 4–8 developers with coding governance, sprint discipline and architectural consistency.",
      "Design scalable modular enterprise solutions and microservices-oriented architecture.",
      "Implement secure REST APIs and large CRUD surfaces with authentication and validation controls.",
      "Improve reliability through structured testing, AI-assisted defect resolution and controlled deployments.",
      "Accelerate delivery using AI-assisted code generation, automated scaffolding and reusable architecture templates.",
    ],
    technologies: [
      "ASP.NET Core",
      "Angular",
      "React",
      "Next.js",
      "Microservices",
      "REST APIs",
      "SQL Server",
      "AI-assisted development",
    ],
    achievements: [
      "Reported 20–40% application performance improvement through refactoring, indexing and service optimization.",
      "Delivered approximately 30+ REST APIs and 200+ CRUD operations in relevant project contexts.",
      "Maintained 100% on-time delivery in the reported project contexts.",
      "Associated projects: Tajeed (Angular 19, ASP.NET Core 8, SQL Server 2022) and Rawaje (Next.js 16, React 19, Node.js, Express, SQL Server, MongoDB).",
    ],
    projectAssociation: "Tajeed · Rawaje",
    sortOrder: 2,
  },
  {
    id: "sharjah-rta",
    organization: "Sharjah Roads & Transport Authority (SRTA)",
    role: "Programmer",
    location: "Sharjah, UAE",
    startDate: "November 2018",
    endDate: "January 2024",
    employmentStatus: "previous",
    datesVerified: true,
    summary:
      "Contributed to public-sector application development over a multi-year engagement, working with a team of five on enterprise web solutions.",
    responsibilities: [
      "Develop and maintain public-sector application features across frontend and backend stacks.",
      "Collaborate with a five-member team on delivery for transport-authority systems.",
      "Work with microservices-oriented integrations and modern web UI frameworks.",
    ],
    technologies: [
      "Angular",
      "React.js",
      "Node.js",
      "Express.js",
      "Microservices",
      "PostgreSQL",
      "MongoDB",
    ],
    achievements: [
      "Sustained contribution across a four-year public-sector project period.",
    ],
    sortOrder: 3,
  },
  {
    id: "techieson",
    organization: "TechiesOn LLC",
    role: "Software Consultant",
    location: "Dubai, UAE",
    startDate: "June 2017",
    endDate: "January 2018",
    employmentStatus: "previous",
    datesVerified: true,
    summary:
      "Software consulting engagement in Dubai supporting application delivery for client needs.",
    responsibilities: [
      "Provide software consulting and implementation support for client application work.",
    ],
    technologies: [],
    achievements: [],
    sortOrder: 4,
  },
  {
    id: "infosys",
    organization: "Infosys Limited",
    role: "Technology Analyst",
    location: "India",
    startDate: "November 2012",
    endDate: "March 2017",
    employmentStatus: "previous",
    datesVerified: true,
    summary:
      "Technology Analyst role delivering software solutions within Infosys engagement and delivery frameworks.",
    responsibilities: [
      "Analyze, develop and support enterprise application components within project teams.",
      "Collaborate across delivery cycles spanning requirements, development and release support.",
    ],
    technologies: [],
    achievements: [],
    sortOrder: 5,
  },
  {
    id: "tcs",
    organization: "Tata Consultancy Services (TCS)",
    role: "Software Developer",
    location: "India",
    startDate: "August 2011",
    endDate: "August 2012",
    employmentStatus: "previous",
    datesVerified: true,
    summary:
      "Software Developer role contributing to enterprise application development at the start of a long-term IT career.",
    responsibilities: [
      "Develop and maintain application features as part of enterprise project teams.",
    ],
    technologies: [],
    achievements: [],
    sortOrder: 6,
  },
];

export function getOrderedExperience(): ExperienceEntry[] {
  return [...experienceEntries].sort((a, b) => a.sortOrder - b.sortOrder);
}
