import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { Container } from "./Container";

type PageIntroProps = {
  eyebrow?: string;
  title: string;
  description: string;
  actions?: ReactNode;
  className?: string;
};

/**
 * Shared page header for content routes (Phase 2 placeholders → Phase 3+ pages).
 */
export function PageIntro({
  eyebrow,
  title,
  description,
  actions,
  className,
}: PageIntroProps) {
  return (
    <div
      className={cn(
        "relative border-b border-border/60 bg-surface/40",
        className
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_oklch(0.4_0.12_250_/_0.22),_transparent_50%)]"
      />
      <Container className="relative py-14 sm:py-16 lg:py-20">
        <div className="max-w-3xl space-y-4">
          {eyebrow ? (
            <p className="text-sm font-medium tracking-[0.14em] text-brand uppercase">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            {title}
          </h1>
          <p className="text-lg text-muted-foreground text-pretty">{description}</p>
          {actions ? <div className="flex flex-wrap gap-3 pt-2">{actions}</div> : null}
        </div>
      </Container>
    </div>
  );
}
