import type { Metadata } from "next";

import { ExperienceTimeline } from "@/components/experience/ExperienceTimeline";
import { PageIntro } from "@/components/layout/PageIntro";
import { Section } from "@/components/layout/Section";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Experience",
  description:
    "Professional experience timeline for Sheik Abdul Khadar across Core42, Ministry of Defense, Sharjah RTA, TechiesOn, Infosys, and TCS.",
  path: "/experience/",
});

export default function ExperiencePage() {
  return (
    <div>
      <PageIntro
        eyebrow="Experience"
        title="Career journey across UAE and India"
        description="Employment history synced from CV: Core42 – DGE, Ministry of Defense, Sharjah RTA, TechiesOn LLC, Infosys and TCS — newest roles first."
      />
      <Section
        id="timeline"
        title="Employment timeline"
        description="Verified roles and dates from CV. MoD project details stay high-level and non-confidential."
      >
        <ExperienceTimeline />
      </Section>
    </div>
  );
}
