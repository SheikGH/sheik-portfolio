import type { Profile } from "@/types/profile";

/**
 * Single source of truth for professional identity.
 * Synced from CV (Sheik_Abdul_Khadar.docx) and LinkedIn.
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
    "Senior Full Stack Developer and Solution Architect with 12+ years of experience delivering enterprise and public-sector applications across the UAE and India using .NET, Angular, React, Next.js, Microservices and practical AI.",
  summary: [
    "Senior Full Stack Developer and Solution Architect with 12+ years delivering enterprise and public-sector applications across the UAE and India.",
    "Combines hands-on engineering with solution design, modular architecture, API development, database integration and technical leadership across ASP.NET Core, Angular, React, Next.js, Node.js, SQL Server and Oracle.",
    "Experienced leading offshore teams of 4–8 developers through architecture, sprint planning, coding governance, testing and deployment while maintaining strong on-time delivery discipline.",
    "Applies practical AI in enterprise delivery — document extraction, survey chatbots, NLP transcription, ML-assisted forecasting support and AI-assisted coding/scaffolding — positioned as applied engineering, not AI research science.",
  ],
  yearsExperienceLabel: "12+",
  email: "sheik.ak2006@gmail.com",
  linkedInUrl: "https://www.linkedin.com/in/sheik627821/",
  githubUrl: "https://github.com/SheikGH",
  cvPath: "/documents/Sheik_Abdul_Khadar_CV.pdf",
  cvAvailable: true,
  profileImageSrc: "/images/profile/myphoto.png",
  profileImageAlt: "Professional profile photo of Sheik Abdul Khadar",
  education: [
    {
      degree: "Bachelor of Engineering (B.E.)",
      field: "Electronics and Communication Engineering",
      institution: "Anna University, India",
      graduationYear: "2006",
      notes: "Jun 2002 – Mar 2006. Microsoft Certification 70-486 (ASP.NET MVC 4). Currently pursuing an Artificial Intelligence course with Hope AI.",
    },
  ],
  leadership: [
    {
      title: "Offshore team leadership",
      description:
        "Leading offshore development teams of approximately 4–8 developers through planning, coding governance, mentoring and delivery coordination.",
    },
    {
      title: "Architecture & design",
      description:
        "Driving Clean Architecture, CQRS, microservices and modular enterprise design decisions for public-sector and commercial systems.",
    },
    {
      title: "Delivery coordination",
      description:
        "Owning sprint planning, development oversight, structured testing, CI/CD-aligned deployments and production support.",
    },
    {
      title: "Developer mentoring",
      description:
        "Raising team productivity through standards, reusable templates and AI-assisted engineering workflows.",
    },
  ],
  stats: [
    {
      id: "years",
      label: "Years of experience",
      value: "12+",
      reported: false,
      detail: "Enterprise and public-sector software development across UAE and India.",
    },
    {
      id: "apis",
      label: "REST APIs delivered",
      value: "30+",
      reported: true,
      detail: "Reported from defence/enterprise delivery contexts, with 200+ CRUD operations.",
    },
    {
      id: "performance",
      label: "Performance improvement",
      value: "20–40%",
      reported: true,
      detail: "Reported gains through backend refactoring, indexing and service optimization.",
    },
    {
      id: "ai-productivity",
      label: "AI-assisted time savings",
      value: "~40%",
      reported: true,
      detail: "Reported development-time savings using Cursor AI and assisted scaffolding workflows.",
    },
  ],
  aboutHighlights: [
    "12+ years designing and delivering enterprise and public-sector applications in the UAE and India.",
    "Hands-on ASP.NET Core, Angular, React, Next.js, REST APIs, Microservices, Clean Architecture and CQRS.",
    "Technical leadership across architecture, code quality, sprint delivery and mentoring for teams of 4–8.",
    "Practical AI delivery experience: document intelligence, survey chatbots, NLP transcription support and AI-assisted engineering.",
    "Microsoft Certification 70-486; currently continuing AI learning with Hope AI.",
  ],
  aiInterestSummary:
    "I apply AI where it improves enterprise products and delivery speed — document extraction, survey generation assistants, chatbots, Arabic-English NLP support and AI-assisted scaffolding — while clearly separating production initiatives, learning experiments (RAG/MCP) and planned work.",
};
