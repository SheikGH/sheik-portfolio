"use client";

import { primaryNavigation } from "@/data/navigation";
import { cn } from "@/lib/utils";

import { NavLink } from "./NavLink";

type DesktopNavProps = {
  className?: string;
};

export function DesktopNav({ className }: DesktopNavProps) {
  return (
    <nav
      aria-label="Primary"
      className={cn("hidden items-center gap-0.5 lg:flex", className)}
    >
      {primaryNavigation.map((item) => (
        <NavLink key={item.href} href={item.href} title={item.description}>
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}
