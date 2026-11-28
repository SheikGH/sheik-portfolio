import Link from "next/link";

import { Section } from "@/components/layout/Section";
import { buttonVariants } from "@/components/ui/button";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

export function RecruiterCta() {
  return (
    <Section
      id="contact-cta"
      eyebrow="For recruiters & hiring managers"
      title="Open to senior full-stack, technical lead and architecture conversations in the UAE"
      description="Based in Abu Dhabi and experienced delivering enterprise .NET applications, leading teams and integrating practical AI capabilities."
      containerSize="narrow"
    >
      <div className="rounded-2xl border border-border/60 bg-gradient-to-br from-surface-elevated/80 to-surface/40 p-6 sm:p-8">
        <p className="text-sm text-muted-foreground text-pretty">
          {profile.location} · {profile.yearsExperienceLabel} years experience ·
          Enterprise .NET · Angular · Microservices · AI-enabled applications
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/contact/" className={cn(buttonVariants({ size: "lg" }))}>
            Contact
          </Link>
          <Link
            href="/experience/"
            className={cn(buttonVariants({ size: "lg", variant: "outline" }))}
          >
            View experience
          </Link>
        </div>
      </div>
    </Section>
  );
}
