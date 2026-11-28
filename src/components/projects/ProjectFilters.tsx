"use client";

import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { PROJECT_CATEGORIES } from "@/lib/projects";
import type { Project, ProjectCategory } from "@/types/project";

import { ProjectCard } from "./ProjectCard";

type CategoryFilter = "all" | ProjectCategory;

type ProjectFiltersProps = {
  projects: Project[];
};

export function ProjectFilters({ projects }: ProjectFiltersProps) {
  const [category, setCategory] = useState<CategoryFilter>("all");

  const filtered = useMemo(() => {
    if (category === "all") {
      return projects;
    }

    return projects.filter((project) => project.category === category);
  }, [category, projects]);

  const counts = useMemo(() => {
    const map = Object.fromEntries(
      PROJECT_CATEGORIES.map((item) => [item, 0])
    ) as Record<ProjectCategory, number>;

    for (const project of projects) {
      map[project.category] += 1;
    }

    return map;
  }, [projects]);

  return (
    <div className="space-y-8">
      <div
        role="toolbar"
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-2"
      >
        <Button
          size="sm"
          variant={category === "all" ? "default" : "outline"}
          aria-pressed={category === "all"}
          onClick={() => setCategory("all")}
        >
          All ({projects.length})
        </Button>
        {PROJECT_CATEGORIES.map((item) => (
          <Button
            key={item}
            size="sm"
            variant={category === item ? "default" : "outline"}
            aria-pressed={category === item}
            onClick={() => setCategory(item)}
          >
            {item} ({counts[item]})
          </Button>
        ))}
      </div>

      <p className="text-sm text-muted-foreground" aria-live="polite">
        Showing {filtered.length} project{filtered.length === 1 ? "" : "s"}
        {category === "all" ? "" : ` in ${category}`}.
      </p>

      {filtered.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-border/70 bg-surface/40 px-6 py-12 text-center">
          <p className="font-medium text-foreground">No projects in this category</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Choose another filter or view all projects.
          </p>
          <Button
            className="mt-4"
            variant="outline"
            size="sm"
            onClick={() => setCategory("all")}
          >
            Show all projects
          </Button>
        </div>
      )}
    </div>
  );
}
