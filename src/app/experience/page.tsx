import type { Metadata } from "next";

import { ExperienceTimeline } from "@/components/experience/ExperienceTimeline";
import { PageIntro } from "@/components/layout/PageIntro";
import { Section } from "@/components/layout/Section";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Experience",
  description:
    "Professional experience timeline for Sheik Abdul Khadar across Core42, Ministry of Defence, Sharjah RTA, TCS, and Infosys.",
  path: "/experience/",
});

export default function ExperiencePage() {
  return (
    <div>
      <PageIntro
        eyebrow="Experience"
        title="Career journey across UAE and India"
        description="Configurable employment history for Core42, Ministry of Defence, Sharjah RTA, TCS and Infosys. Unverified dates and roles are shown as TBD — never invented."
      />
      <Section
        id="timeline"
        title="Employment timeline"
        description="Newest roles first. Update entries in src/data/experience.ts as details are confirmed."
      >
        <ExperienceTimeline />
      </Section>
    </div>
  );
}
