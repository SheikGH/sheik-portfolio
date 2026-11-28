import Link from "next/link";
import { MailIcon, MapPinIcon } from "lucide-react";

import { GitHubMark, LinkedInMark } from "@/components/shared/SocialMarks";
import { Separator } from "@/components/ui/separator";
import { footerNavigation } from "@/data/navigation";
import { profile } from "@/data/profile";
import { SITE_NAME } from "@/lib/constants";
import { isConfiguredEmail, isConfiguredHttpUrl } from "@/lib/links";

import { Container } from "./Container";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const linkedInReady = isConfiguredHttpUrl(profile.linkedInUrl);
  const emailReady = isConfiguredEmail(profile.email);

  return (
    <footer
      className="mt-auto border-t border-border/60 bg-surface/50"
      aria-label="Site footer"
    >
      <Container className="py-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="space-y-3">
            <p className="font-heading text-lg font-semibold tracking-tight">
              {SITE_NAME}
            </p>
            <p className="max-w-md text-sm text-muted-foreground text-pretty">
              Senior Full Stack Developer and Solution Architect delivering
              enterprise .NET applications, technical leadership, and practical
              AI-enabled solutions in the UAE.
            </p>
            <p className="inline-flex items-center gap-2 text-sm text-muted-foreground">
              <MapPinIcon className="size-4 text-brand" aria-hidden />
              {profile.location}
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-sm font-medium text-foreground">Explore</p>
            <ul className="space-y-2">
              {footerNavigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <p className="text-sm font-medium text-foreground">Connect</p>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <GitHubMark className="size-4" />
                  GitHub
                </a>
              </li>
              <li>
                {linkedInReady ? (
                  <a
                    href={profile.linkedInUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <LinkedInMark className="size-4" />
                    LinkedIn
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 text-muted-foreground/70">
                    <LinkedInMark className="size-4" />
                    LinkedIn (configure in profile)
                  </span>
                )}
              </li>
              <li>
                {emailReady ? (
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <MailIcon className="size-4" aria-hidden />
                    Email
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 text-muted-foreground/70">
                    <MailIcon className="size-4" aria-hidden />
                    Email (configure in profile)
                  </span>
                )}
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-border/60" />

        <div className="flex flex-col gap-2 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE_NAME}. Personal portfolio.
          </p>
          <p>Built with Next.js · Static export for Cloudflare Pages</p>
        </div>
      </Container>
    </footer>
  );
}
