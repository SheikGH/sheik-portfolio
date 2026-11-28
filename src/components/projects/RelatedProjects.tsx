import { projects } from "@/data/projects";
import type { Project } from "@/types/project";

import { ProjectCard } from "./ProjectCard";

type RelatedProjectsProps = {
  current: Project;
  limit?: number;
};

export function RelatedProjects({ current, limit = 2 }: RelatedProjectsProps) {
  const related = projects
    .filter(
      (project) =>
        project.id !== current.id && project.category === current.category
    )
    .slice(0, limit);

  const fallback =
    related.length > 0
      ? related
      : projects
          .filter((project) => project.id !== current.id && project.featured)
          .slice(0, limit);

  if (fallback.length === 0) {
    return null;
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {fallback.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}
