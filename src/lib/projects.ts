import type { Project, ProjectCategory, ProjectStatus } from "@/types/project";

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "Enterprise Applications",
  "AI Applications",
  "Developer Tools",
  "Learning Projects",
];

export function getProjectGithubLinks(project: Project): string[] {
  return [
    ...(project.githubUrl ? [project.githubUrl] : []),
    ...(project.githubUrls ?? []),
  ];
}

export function getGithubRepoLabel(url: string): string {
  try {
    const pathname = new URL(url).pathname.replace(/^\//, "");
    return pathname || "GitHub repository";
  } catch {
    return "GitHub repository";
  }
}

export function getStatusTone(status: ProjectStatus): {
  badgeClassName: string;
  notice: string;
} {
  switch (status) {
    case "professional":
      return {
        badgeClassName:
          "border-brand/40 bg-brand/15 text-brand-foreground/90 hover:bg-brand/20",
        notice:
          "Professional / employer project. No confidential employer code, screenshots or internal infrastructure are published.",
      };
    case "learning":
      return {
        badgeClassName:
          "border-sky-400/30 bg-sky-400/10 text-sky-100 hover:bg-sky-400/15",
        notice:
          "Learning / implementation project. Capabilities reflect exploration and hands-on practice, not a production client delivery claim.",
      };
    case "planned":
      return {
        badgeClassName:
          "border-violet-400/30 bg-violet-400/10 text-violet-100 hover:bg-violet-400/15",
        notice:
          "Planned / in development. Features listed here are not presented as completed functionality.",
      };
    case "in-progress":
      return {
        badgeClassName:
          "border-amber-400/30 bg-amber-400/10 text-amber-100 hover:bg-amber-400/15",
        notice:
          "Actively in progress. Some capabilities may still be incomplete.",
      };
    case "completed":
      return {
        badgeClassName:
          "border-emerald-400/30 bg-emerald-400/10 text-emerald-100 hover:bg-emerald-400/15",
        notice: "Completed publicly shareable work or tooling.",
      };
    default:
      return {
        badgeClassName: "",
        notice: "",
      };
  }
}
