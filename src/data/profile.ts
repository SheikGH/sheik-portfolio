import type { Profile } from "@/types/profile";

/**
 * Single source of truth for professional identity.
 * Update placeholders here when email, LinkedIn, education institution/year, or CV are confirmed.
 */
export const profile: Profile = {
  fullName: "Sheik Abdul Khadar",
  shortName: "Sheik",
  location: "Abu Dhabi, UAE",
  professionalTitle:
    "Senior Full Stack Developer | .NET Technical Lead | Solution Architect | AI-Enabled Application Developer",
  headline:
    "Building Enterprise Applications. Designing Scalable Architectures. Enabling AI-Powered Solutions.",
  subheadline:
    "Senior Full Stack Developer and Solution Architect with 12+ years of experience delivering enterprise applications using .NET, Angular, Microservices and modern AI technologies.",
  summary: [
    "Senior Full Stack Developer, Solution Architect and Technical Lead with 12+ years of experience designing, developing and delivering enterprise applications across UAE and India.",
    "Experienced in enterprise application development, .NET technologies, Angular, React, REST APIs, Microservices, Clean Architecture, CQRS, database design and technical leadership.",
    "Experienced in leading development teams, defining technical architecture, implementing coding standards, coordinating delivery and improving application performance.",
    "Actively exploring AI-enabled application development, including Generative AI, RAG, MCP, NLP, chatbot integration and AI-assisted software engineering.",
  ],
  yearsExperienceLabel: "12+",
  email: "YOUR_EMAIL",
  linkedInUrl: "YOUR_LINKEDIN_URL",
  githubUrl: "https://github.com/SheikGH",
  cvPath: "/documents/Sheik_Abdul_Khadar_CV.pdf",
  cvAvailable: false,
  profileImageSrc: "/images/profile/sheik-placeholder.svg",
  profileImageAlt: "Professional profile placeholder for Sheik Abdul Khadar",
  education: [
    {
      degree: "Bachelor of Engineering (B.E.)",
      field: "Electronics and Communication Engineering",
      institution: null,
      graduationYear: null,
      notes: "Institution and graduation year are configurable pending confirmation.",
    },
  ],
  leadership: [
    {
      title: "Offshore team leadership",
      description:
        "Leading offshore development teams of approximately 4–8 developers through planning, delivery and mentoring.",
    },
    {
      title: "Architecture & design",
      description:
        "Driving technical architecture decisions, Clean Architecture patterns and enterprise application design.",
    },
    {
      title: "Delivery coordination",
      description:
        "Task assignment, sprint planning, code review, coding governance, testing, deployment and production support.",
    },
    {
      title: "Developer mentoring",
      description:
        "Providing technical guidance and raising team productivity through standards and AI-assisted workflows.",
    },
  ],
  stats: [
    {
      id: "years",
      label: "Years of experience",
      value: "12+",
      reported: false,
      detail: "Enterprise software development across UAE and India.",
    },
    {
      id: "apis",
      label: "REST APIs delivered",
      value: "30+",
      reported: true,
      detail: "Reported achievement from relevant project contexts.",
    },
    {
      id: "performance",
      label: "Performance improvement",
      value: "20–40%",
      reported: true,
      detail: "Reported application performance gains in relevant contexts.",
    },
    {
      id: "ai-productivity",
      label: "AI-assisted time savings",
      value: "~40%",
      reported: true,
      detail: "Reported development-time savings through AI-assisted workflows.",
    },
  ],
  aboutHighlights: [
    "12+ years designing and delivering enterprise applications.",
    "Hands-on .NET, Angular, React, REST APIs, Microservices and Clean Architecture.",
    "Technical leadership across architecture, code quality, sprint delivery and mentoring.",
    "Practical focus on AI-enabled features — Generative AI, RAG, MCP and chatbot integration — positioned honestly as applied engineering, not research science.",
  ],
  aiInterestSummary:
    "I apply AI where it improves enterprise products and developer productivity — FAQ chatbots, document Q&A, RAG, MCP tooling and AI-assisted scaffolding — while clearly separating implemented work, learning experiments and planned initiatives.",
};
