import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Container } from "@/components/layout/Container";
import { PageIntro } from "@/components/layout/PageIntro";
import { Section } from "@/components/layout/Section";
import { ProjectStatusBadge } from "@/components/projects/ProjectStatusBadge";
import { ProjectStatusNotice } from "@/components/projects/ProjectStatusNotice";
import { RelatedProjects } from "@/components/projects/RelatedProjects";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { TechBadge } from "@/components/ui/tech-badge";
import { getProjectBySlug, projects } from "@/data/projects";
import { buildPageMetadata } from "@/lib/metadata";
import {
  getGithubRepoLabel,
  getProjectGithubLinks,
} from "@/lib/projects";
import { cn } from "@/lib/utils";

type ProjectDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return buildPageMetadata({
      title: "Project not found",
      path: "/projects/",
    });
  }

  return buildPageMetadata({
    title: project.title,
    description: project.shortDescription,
    path: `/projects/${project.slug}/`,
  });
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const githubLinks = getProjectGithubLinks(project);

  return (
    <div>
      <PageIntro
        eyebrow={project.category}
        title={project.title}
        description={project.shortDescription}
        actions={
          <>
            <ProjectStatusBadge
              status={project.status}
              label={project.statusLabel}
            />
            <Badge variant="secondary">{project.category}</Badge>
            <Link
              href="/projects/"
              className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
            >
              All projects
            </Link>
          </>
        }
      />

      <Container className="space-y-6 py-10">
        <ProjectStatusNotice status={project.status} />
        <div className="relative aspect-[16/8] overflow-hidden rounded-2xl border border-border/60 bg-surface">
          <Image
            src={project.thumbnailSrc}
            alt={project.thumbnailAlt}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
        </div>
      </Container>

      <Section title="Overview" description={project.description}>
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-foreground">Technology stack</h3>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <TechBadge key={tech}>{tech}</TechBadge>
            ))}
          </div>
        </div>
      </Section>

      {project.modules && project.modules.length > 0 ? (
        <Section
          title="Key modules"
          description="Major functional areas represented in the solution."
          className="border-y border-border/50 bg-surface/30"
        >
          <ul className="grid gap-3 sm:grid-cols-2">
            {project.modules.map((moduleName) => (
              <li
                key={moduleName}
                className="rounded-xl border border-border/60 bg-card/50 px-4 py-3 text-sm"
              >
                {moduleName}
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <Section title="Responsibilities" description="Contribution focus areas.">
        <ul className="list-inside list-disc space-y-2 text-sm text-muted-foreground">
          {project.responsibilities.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>

      <Section
        title={
          project.status === "planned"
            ? "Planned capabilities"
            : "Capabilities & features"
        }
        description={
          project.status === "planned"
            ? "These items are planned until implementation is verified."
            : "For learning or initiative work, wording reflects current status."
        }
      >
        <ul className="list-inside list-disc space-y-2 text-sm text-muted-foreground">
          {project.features.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        {(githubLinks.length > 0 || project.demoUrl) && (
          <div className="mt-8 space-y-3">
            <h3 className="text-sm font-medium text-foreground">Links</h3>
            <div className="flex flex-wrap gap-3">
              {githubLinks.map((url) => (
                <a
                  key={url}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ variant: "outline" }))}
                >
                  {getGithubRepoLabel(url)}
                </a>
              ))}
              {project.demoUrl ? (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants())}
                >
                  Live demo
                </a>
              ) : null}
            </div>
          </div>
        )}
      </Section>

      <Section
        title="Related projects"
        description="More work in a similar category or featured selection."
        className="border-t border-border/50 bg-surface/20"
      >
        <RelatedProjects current={project} />
      </Section>
    </div>
  );
}
