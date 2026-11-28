import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

type ExternalLinkProps = ComponentPropsWithoutRef<"a">;

/**
 * Secure external anchor defaults for portfolio outbound links.
 */
export function ExternalLink({
  className,
  rel,
  target = "_blank",
  children,
  ...props
}: ExternalLinkProps) {
  const mergedRel = Array.from(
    new Set([...(rel?.split(/\s+/) ?? []), "noopener", "noreferrer"])
  ).join(" ");

  return (
    <a
      {...props}
      target={target}
      rel={mergedRel}
      className={cn(className)}
    >
      {children}
    </a>
  );
}
