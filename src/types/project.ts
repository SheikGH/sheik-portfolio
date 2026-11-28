export type ProjectCategory =
  | "Enterprise Applications"
  | "AI Applications"
  | "Developer Tools"
  | "Learning Projects";

export type ProjectStatus =
  | "completed"
  | "in-progress"
  | "planned"
  | "learning"
  | "professional";

export type Project = {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  category: ProjectCategory;
  status: ProjectStatus;
  statusLabel: string;
  technologies: string[];
  responsibilities: string[];
  features: string[];
  modules?: string[];
  githubUrl?: string;
  githubUrls?: string[];
  demoUrl?: string;
  featured: boolean;
  thumbnailSrc: string;
  thumbnailAlt: string;
};
