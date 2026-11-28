import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { FadeIn } from "@/components/layout/FadeIn";
import { GitHubMark } from "@/components/shared/SocialMarks";
import { buttonVariants } from "@/components/ui/button";
import { profile } from "@/data/profile";
import { isConfiguredHttpUrl } from "@/lib/links";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const linkedInReady = isConfiguredHttpUrl(profile.linkedInUrl);

  return (
    <section className="relative overflow-hidden border-b border-border/60">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_oklch(0.38_0.12_250_/_0.32),_transparent_55%),radial-gradient(ellipse_at_bottom_right,_oklch(0.32_0.1_295_/_0.18),_transparent_45%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:linear-gradient(to_right,oklch(0.7_0.05_250_/_0.15)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0.7_0.05_250_/_0.15)_1px,transparent_1px)] [background-size:48px_48px]"
      />

      <Container className="relative py-16 sm:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <FadeIn className="space-y-6">
            <p className="text-sm font-medium tracking-[0.14em] text-brand uppercase">
              {profile.location}
            </p>
            <div className="space-y-3">
              <p className="text-lg font-medium text-foreground/90 sm:text-xl">
                {profile.fullName}
              </p>
              <h1 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
                {profile.headline}
              </h1>
            </div>
            <p className="max-w-2xl text-base text-muted-foreground text-pretty sm:text-lg">
              {profile.subheadline}
            </p>
            <p className="text-sm font-medium text-foreground/80">
              {profile.professionalTitle}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              {profile.cvAvailable ? (
                <a
                  href={profile.cvPath}
                  className={cn(buttonVariants({ size: "lg" }))}
                  download
                >
                  Download CV
                </a>
              ) : (
                <span
                  className={cn(
                    buttonVariants({ size: "lg", variant: "secondary" }),
                    "cursor-not-allowed opacity-70"
                  )}
                  title="CV PDF will be available once uploaded"
                >
                  Download CV (coming soon)
                </span>
              )}
              <Link
                href="/projects/"
                className={cn(buttonVariants({ size: "lg", variant: "outline" }))}
              >
                View Projects
              </Link>
              {linkedInReady ? (
                <a
                  href={profile.linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ size: "lg", variant: "ghost" }))}
                >
                  LinkedIn
                </a>
              ) : null}
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ size: "lg", variant: "ghost" }),
                  "gap-2"
                )}
              >
                <GitHubMark className="size-4" />
                GitHub
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={0.12} className="mx-auto w-full max-w-sm lg:mx-0 lg:justify-self-end">
            <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-surface/60 p-3 shadow-[0_0_0_1px_oklch(0.4_0.05_250_/_0.2)]">
              <Image
                src={profile.profileImageSrc}
                alt={profile.profileImageAlt}
                width={480}
                height={480}
                priority
                className="h-auto w-full rounded-xl"
              />
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
