import Link from "next/link";

import { Section } from "@/components/layout/Section";
import { TechBadge } from "@/components/ui/tech-badge";
import { buttonVariants } from "@/components/ui/button";
import { getFeaturedSkills } from "@/data/skills";
import { cn } from "@/lib/utils";

export function SkillsPreview() {
  const featured = getFeaturedSkills(14);

  return (
    <Section
      id="skills-preview"
      eyebrow="Technical expertise"
      title="Technologies used to design and deliver enterprise systems"
      description="Grouped skills without percentage meters — focused on practical capability across backend, frontend, architecture and applied AI."
      className="border-y border-border/50 bg-surface/30"
    >
      <div className="flex flex-wrap gap-2.5">
        {featured.map((skill) => (
          <TechBadge key={skill.id} className="px-3 py-1.5 text-sm">
            {skill.name}
          </TechBadge>
        ))}
      </div>
      <div className="mt-8">
        <Link href="/skills/" className={cn(buttonVariants({ variant: "outline" }))}>
          Explore all skills
        </Link>
      </div>
    </Section>
  );
}
