import { profile } from "@/data/profile";
import type { GitHubRepository } from "@/types/github";

/**
 * Manually curated repositories — no GitHub API token required.
 * Optional public API enrichment can be added later without breaking static export.
 */
export const githubProfileUrl = profile.githubUrl;

export const githubRepositories: GitHubRepository[] = [
  {
    id: "scripts-auto-dotnet",
    name: "Scripts_Auto_DotNetCore",
    description:
      "Reusable .NET Clean Architecture project scaffolding tool designed to accelerate initial project setup.",
    url: "https://github.com/SheikGH/Scripts_Auto_DotNetCore",
    technologies: ["C#", ".NET", "Clean Architecture", "Templates"],
    featured: true,
    relatedProjectSlug: "scripts-auto-dotnetcore",
  },
  {
    id: "sms-backend",
    name: "SMS_Asp.NetCore_WebAPI_Backend",
    description:
      "ASP.NET Core Web API backend for the Student Management System learning project.",
    url: "https://github.com/SheikGH/SMS_Asp.NetCore_WebAPI_Backend",
    technologies: ["ASP.NET Core Web API", "C#", "SQL Server"],
    featured: true,
    relatedProjectSlug: "student-management-system",
  },
  {
    id: "sms-frontend",
    name: "SMS_React_Frontend",
    description:
      "React frontend for the Student Management System, demonstrating frontend/backend integration.",
    url: "https://github.com/SheikGH/SMS_React_Frontend",
    technologies: ["React", "JavaScript", "Web UI"],
    featured: true,
    relatedProjectSlug: "student-management-system",
  },
];

export function getFeaturedRepositories(): GitHubRepository[] {
  return githubRepositories.filter((repo) => repo.featured);
}
