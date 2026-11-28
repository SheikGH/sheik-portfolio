import type { Metadata } from "next";

import { PageIntro } from "@/components/layout/PageIntro";
import { Section } from "@/components/layout/Section";
import { ProjectFilters } from "@/components/projects/ProjectFilters";
import { projects } from "@/data/projects";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Projects",
  description:
    "Project showcase for enterprise applications, AI applications, developer tools, and learning projects by Sheik Abdul Khadar.",
  path: "/projects/",
});

export default function ProjectsPage() {
  return (
    <div>
      <PageIntro
        eyebrow="Projects"
        title="Selected work across enterprise delivery and AI exploration"
        description="Filter by category. Status badges distinguish professional work, learning projects, planned initiatives and completed tooling — planned items are never shown as finished products."
      />
      <Section
        id="project-grid"
        title="Project showcase"
        description="Cards include technology stack, status, detail links and GitHub links when publicly available."
      >
        <ProjectFilters projects={projects} />
      </Section>
    </div>
  );
}
