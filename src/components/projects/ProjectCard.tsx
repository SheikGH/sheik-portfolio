import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon, ExternalLinkIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { TechBadge } from "@/components/ui/tech-badge";
import {
  getGithubRepoLabel,
  getProjectGithubLinks,
} from "@/lib/projects";
import type { Project } from "@/types/project";
import { cn } from "@/lib/utils";

import { ProjectStatusBadge } from "./ProjectStatusBadge";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const githubLinks = getProjectGithubLinks(project);
  const primaryGithub = githubLinks[0];

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border/60 bg-card/70 transition-colors hover:border-brand/35">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border/50 bg-surface">
        <Image
          src={project.thumbnailSrc}
          alt={project.thumbnailAlt}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          <ProjectStatusBadge
            status={project.status}
            label={project.statusLabel}
            className="backdrop-blur-sm"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="space-y-2">
          <Badge variant="secondary">{project.category}</Badge>
          <h3 className="font-heading text-lg font-semibold tracking-tight text-balance">
            <Link
              href={`/projects/${project.slug}/`}
              className="rounded-sm outline-none transition-colors hover:text-brand focus-visible:ring-2 focus-visible:ring-ring"
            >
              {project.title}
            </Link>
          </h3>
          <p className="text-sm text-muted-foreground text-pretty">
            {project.shortDescription}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {project.technologies.slice(0, 5).map((tech) => (
            <TechBadge key={tech}>{tech}</TechBadge>
          ))}
          {project.technologies.length > 5 ? (
            <TechBadge>+{project.technologies.length - 5}</TechBadge>
          ) : null}
        </div>

        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          <Link
            href={`/projects/${project.slug}/`}
            className={cn(buttonVariants({ size: "sm" }), "gap-1.5")}
          >
            Details
            <ArrowUpRightIcon className="size-3.5" aria-hidden />
          </Link>

          {primaryGithub ? (
            <a
              href={primaryGithub}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ size: "sm", variant: "outline" }),
                "gap-1.5"
              )}
              title={getGithubRepoLabel(primaryGithub)}
            >
              GitHub
              {githubLinks.length > 1 ? ` (${githubLinks.length})` : ""}
            </a>
          ) : null}

          {project.demoUrl ? (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ size: "sm", variant: "ghost" }),
                "gap-1.5"
              )}
            >
              Demo
              <ExternalLinkIcon className="size-3.5" aria-hidden />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
