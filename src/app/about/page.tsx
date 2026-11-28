import type { Metadata } from "next";
import Link from "next/link";

import { PageIntro } from "@/components/layout/PageIntro";
import { Section } from "@/components/layout/Section";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { profile } from "@/data/profile";
import { buildPageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata: Metadata = buildPageMetadata({
  title: "About",
  description:
    "About Sheik Abdul Khadar — Senior Full Stack Developer and Solution Architect with 12+ years of enterprise experience in the UAE and India.",
  path: "/about/",
});

export default function AboutPage() {
  const education = profile.education[0];

  return (
    <div>
      <PageIntro
        eyebrow="About"
        title="Enterprise engineer, technical lead, and practical AI adopter"
        description={profile.summary[0]}
      />

      <Section
        id="introduction"
        title="Professional introduction"
        description="A recruiter-friendly snapshot of experience, leadership and technical focus."
      >
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4 text-base text-muted-foreground text-pretty">
            {profile.summary.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <Card className="border-border/60 bg-card/60 h-fit">
            <CardHeader>
              <CardTitle>Quick facts</CardTitle>
              <CardDescription>ATS-conscious highlights</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-sm text-muted-foreground">
                {profile.aboutHighlights.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </Section>

      <Section
        id="leadership"
        title="Technical leadership"
        description="How I support teams from architecture decisions through delivery and mentoring."
        className="border-y border-border/50 bg-surface/30"
      >
        <div className="grid gap-4 md:grid-cols-2">
          {profile.leadership.map((item) => (
            <article
              key={item.title}
              className="rounded-xl border border-border/60 bg-card/50 p-5"
            >
              <h3 className="font-heading text-lg font-semibold tracking-tight">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground text-pretty">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section
        id="ai-interests"
        title="AI application development interests"
        description="Applied AI for enterprise products and engineering productivity — not AI/ML research positioning."
      >
        <p className="max-w-3xl text-muted-foreground text-pretty">
          {profile.aiInterestSummary}
        </p>
      </Section>

      <Section
        id="education"
        title="Education"
        description="Formal academic foundation supporting a long software engineering career."
        containerSize="narrow"
      >
        <Card className="border-border/60 bg-card/60">
          <CardHeader>
            <CardTitle>
              {education.degree} — {education.field}
            </CardTitle>
            <CardDescription>
              {education.institution ?? "Institution TBD"}
              {education.graduationYear
                ? ` · ${education.graduationYear}`
                : " · Graduation year TBD"}
            </CardDescription>
          </CardHeader>
          {education.notes ? (
            <CardContent>
              <p className="text-sm text-muted-foreground">{education.notes}</p>
            </CardContent>
          ) : null}
        </Card>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/experience/"
            className={cn(buttonVariants({ variant: "default" }))}
          >
            View experience
          </Link>
          <Link
            href="/skills/"
            className={cn(buttonVariants({ variant: "outline" }))}
          >
            View skills
          </Link>
        </div>
      </Section>
    </div>
  );
}
