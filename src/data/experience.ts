import type { ExperienceEntry } from "@/types/experience";

/**
 * Employment history. Unverified roles/dates remain null — do not invent values.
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
      "Building and evolving an enterprise survey platform with modern full-stack practices, API architecture and AI integration initiatives.",
    responsibilities: [
      "Enterprise application development for the Estbyaan Survey Platform.",
      "API architecture and frontend/backend integration.",
      "Technical design and workflow implementation across Survey Builder, Back Office, Process Manager and Field Data Collection modules.",
      "Supporting AI integration initiatives such as document extraction, survey chatbot, NLP and AI-powered data interpretation (initiative/development status).",
    ],
    technologies: [
      "Angular",
      "ASP.NET Core",
      "Oracle",
      "Microservices",
      "Clean Architecture",
      "CQRS",
      "API Gateway",
    ],
    achievements: [
      "Contributing to a large-scale government enterprise survey platform.",
      "Applying Clean Architecture and CQRS patterns in a microservices context.",
    ],
    projectAssociation: "Estbyaan – Enterprise Survey Platform",
    sortOrder: 1,
  },
  {
    id: "mod",
    organization: "Ministry of Defence",
    role: null,
    location: "Abu Dhabi, UAE",
    startDate: null,
    endDate: null,
    employmentStatus: "previous",
    datesVerified: false,
    summary:
      "Previous enterprise application experience within a government defence environment. Role title, dates and detailed responsibilities will be published once verified.",
    responsibilities: [
      "Enterprise application development experience (details pending confirmation).",
    ],
    technologies: [],
    achievements: [],
    sortOrder: 2,
  },
  {
    id: "sharjah-rta",
    organization: "Sharjah RTA",
    role: null,
    location: "Sharjah, UAE",
    startDate: null,
    endDate: null,
    employmentStatus: "previous",
    datesVerified: false,
    summary:
      "Enterprise application development experience with Sharjah RTA. Dates and verified responsibilities will be added when confirmed.",
    responsibilities: [
      "Enterprise application development experience (details pending confirmation).",
    ],
    technologies: [],
    achievements: [],
    sortOrder: 3,
  },
  {
    id: "tcs",
    organization: "Tata Consultancy Services (TCS)",
    role: null,
    location: null,
    startDate: null,
    endDate: null,
    employmentStatus: "previous",
    datesVerified: false,
    summary:
      "Software development experience at TCS. Role, location, dates and technology details remain configurable until verified.",
    responsibilities: [
      "Software development experience (details pending confirmation).",
    ],
    technologies: [],
    achievements: [],
    sortOrder: 4,
  },
  {
    id: "infosys",
    organization: "Infosys",
    role: null,
    location: null,
    startDate: null,
    endDate: null,
    employmentStatus: "previous",
    datesVerified: false,
    summary:
      "Software development experience at Infosys. Role, location, dates and technology details remain configurable until verified.",
    responsibilities: [
      "Software development experience (details pending confirmation).",
    ],
    technologies: [],
    achievements: [],
    sortOrder: 5,
  },
];

export function getOrderedExperience(): ExperienceEntry[] {
  return [...experienceEntries].sort((a, b) => a.sortOrder - b.sortOrder);
}
