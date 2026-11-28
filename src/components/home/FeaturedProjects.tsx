import Link from "next/link";

import { Section } from "@/components/layout/Section";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { buttonVariants } from "@/components/ui/button";
import { getFeaturedProjects } from "@/data/projects";
import { cn } from "@/lib/utils";

export function FeaturedProjects() {
  const featured = getFeaturedProjects().slice(0, 3);

  return (
    <Section
      id="featured-projects"
      eyebrow="Featured work"
      title="Projects that show enterprise delivery and AI exploration"
      description="A mix of current professional work, learning implementations and planned initiatives — each labeled with an accurate status."
    >
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {featured.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
      <div className="mt-8">
        <Link
          href="/projects/"
          className={cn(buttonVariants({ variant: "outline" }))}
        >
          View all projects
        </Link>
      </div>
    </Section>
  );
}
