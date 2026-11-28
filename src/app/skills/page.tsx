import type { Metadata } from "next";

import { PageIntro } from "@/components/layout/PageIntro";
import { Section } from "@/components/layout/Section";
import { SkillsExplorer } from "@/components/skills/SkillsExplorer";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Skills",
  description:
    "Technical skills for Sheik Abdul Khadar across .NET, Angular, React, architecture, databases, AI innovation, and DevOps tools.",
  path: "/skills/",
});

export default function SkillsPage() {
  return (
    <div>
      <PageIntro
        eyebrow="Skills"
        title="Technical expertise by category"
        description="Backend, frontend, architecture, databases, applied AI and tooling — presented as professional capability areas without misleading percentage ratings."
      />
      <Section
        id="skills"
        title="Browse by category"
        description="Use the filters to focus on a stack area. Featured items highlight skills most relevant to senior .NET and architecture roles."
      >
        <SkillsExplorer />
      </Section>
    </div>
  );
}
