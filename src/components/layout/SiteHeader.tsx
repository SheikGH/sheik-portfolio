import Link from "next/link";

import { DesktopNav } from "@/components/navigation/DesktopNav";
import { MobileNav } from "@/components/navigation/MobileNav";
import { buttonVariants } from "@/components/ui/button";
import { PROFILE } from "@/lib/constants";
import { cn } from "@/lib/utils";

import { Container } from "./Container";

export function SiteHeader() {
  return (
    <header
      className="sticky top-0 z-40 border-b border-border/50 bg-background/80 backdrop-blur-md"
      aria-label="Site header"
    >
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="group flex min-w-0 flex-col rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <span className="truncate text-sm font-semibold tracking-tight text-foreground transition-colors group-hover:text-brand sm:text-base">
            {PROFILE.fullName}
          </span>
          <span className="hidden truncate text-[11px] text-muted-foreground sm:block">
            Solution Architect · .NET · AI-Enabled Apps
          </span>
        </Link>

        <DesktopNav />

        <div className="flex items-center gap-2">
          <Link
            href="/contact/"
            className={cn(
              buttonVariants({ variant: "default", size: "sm" }),
              "hidden sm:inline-flex"
            )}
          >
            Contact
          </Link>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
