import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

type TechBadgeProps = ComponentPropsWithoutRef<"span">;

/**
 * Technology chip used in skills/projects (no percentage ratings).
 */
export function TechBadge({ className, ...props }: TechBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-border/70 bg-surface-elevated/80 px-2.5 py-1 text-xs font-medium text-foreground/90",
        className
      )}
      {...props}
    />
  );
}
