import type { Metadata } from "next";
import Link from "next/link";
import { DownloadIcon, MailIcon, MapPinIcon } from "lucide-react";

import { PageIntro } from "@/components/layout/PageIntro";
import { Section } from "@/components/layout/Section";
import { GitHubMark, LinkedInMark } from "@/components/shared/SocialMarks";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { profile } from "@/data/profile";
import { isConfiguredEmail, isConfiguredHttpUrl } from "@/lib/links";
import { buildPageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Contact Sheik Abdul Khadar — Senior Full Stack Developer and Solution Architect based in Abu Dhabi, UAE.",
  path: "/contact/",
});

export default function ContactPage() {
  const emailReady = isConfiguredEmail(profile.email);
  const linkedInReady = isConfiguredHttpUrl(profile.linkedInUrl);

  return (
    <div>
      <PageIntro
        eyebrow="Contact"
        title="Let’s discuss enterprise delivery, architecture and AI-enabled applications"
        description="For recruiters, hiring managers and technical leaders in the UAE. Prefer email or LinkedIn once configured — there is no fake contact form that pretends to send a message."
      />

      <Section
        id="channels"
        title="Professional contact channels"
        description="All links are driven from src/data/profile.ts so you can update them without touching UI components."
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Card className="border-border/60 bg-card/60">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MailIcon className="size-4 text-brand" aria-hidden />
                Email
              </CardTitle>
              <CardDescription>
                Direct mailto link when a real address is configured.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {emailReady ? (
                <a
                  href={`mailto:${profile.email}`}
                  className={cn(buttonVariants(), "gap-2")}
                >
                  <MailIcon className="size-4" aria-hidden />
                  {profile.email}
                </a>
              ) : (
                <p className="text-sm text-muted-foreground">
                  Email placeholder: set{" "}
                  <code className="text-foreground">profile.email</code> in{" "}
                  <code className="text-foreground">src/data/profile.ts</code>.
                </p>
              )}
            </CardContent>
          </Card>

          <Card className="border-border/60 bg-card/60">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <LinkedInMark className="size-4 text-brand" />
                LinkedIn
              </CardTitle>
              <CardDescription>
                Professional networking profile URL.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {linkedInReady ? (
                <a
                  href={profile.linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ variant: "outline" }), "gap-2")}
                >
                  <LinkedInMark className="size-4" />
                  Open LinkedIn
                </a>
              ) : (
                <p className="text-sm text-muted-foreground">
                  LinkedIn placeholder: set{" "}
                  <code className="text-foreground">profile.linkedInUrl</code>{" "}
                  in{" "}
                  <code className="text-foreground">src/data/profile.ts</code>.
                </p>
              )}
            </CardContent>
          </Card>

          <Card className="border-border/60 bg-card/60">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GitHubMark className="size-4 text-brand" />
                GitHub
              </CardTitle>
              <CardDescription>
                Public repositories and developer tooling.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-3">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: "outline" }), "gap-2")}
              >
                <GitHubMark className="size-4" />
                {profile.githubUrl.replace("https://", "")}
              </a>
              <Link
                href="/github/"
                className={cn(buttonVariants({ variant: "ghost" }))}
              >
                Repository showcase
              </Link>
            </CardContent>
          </Card>

          <Card className="border-border/60 bg-card/60">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPinIcon className="size-4 text-brand" aria-hidden />
                Location
              </CardTitle>
              <CardDescription>
                UAE market focus — Abu Dhabi and Dubai opportunities.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-foreground">{profile.location}</p>
            </CardContent>
          </Card>
        </div>
      </Section>

      <Section
        id="cv"
        title="Curriculum Vitae"
        description="Download becomes active after the verified PDF is placed in public/documents and cvAvailable is set to true."
        containerSize="narrow"
        className="border-t border-border/50 bg-surface/30"
      >
        {profile.cvAvailable ? (
          <a
            href={profile.cvPath}
            download
            className={cn(buttonVariants({ size: "lg" }), "gap-2")}
          >
            <DownloadIcon className="size-4" aria-hidden />
            Download CV
          </a>
        ) : (
          <div className="rounded-xl border border-dashed border-border/70 bg-card/40 px-5 py-6">
            <p className="font-medium text-foreground">CV coming soon</p>
            <p className="mt-2 text-sm text-muted-foreground text-pretty">
              Add{" "}
              <code className="text-foreground">
                public/documents/Sheik_Abdul_Khadar_CV.pdf
              </code>{" "}
              and set{" "}
              <code className="text-foreground">profile.cvAvailable = true</code>
              .
            </p>
            <span
              className={cn(
                buttonVariants({ size: "lg", variant: "secondary" }),
                "mt-4 inline-flex cursor-not-allowed gap-2 opacity-70"
              )}
              aria-disabled="true"
            >
              <DownloadIcon className="size-4" aria-hidden />
              Download CV (unavailable)
            </span>
          </div>
        )}
      </Section>
    </div>
  );
}
