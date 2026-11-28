import { Badge } from "@/components/ui/badge";
import { getStatusTone } from "@/lib/projects";
import type { ProjectStatus } from "@/types/project";
import { cn } from "@/lib/utils";

type ProjectStatusBadgeProps = {
  status: ProjectStatus;
  label: string;
  className?: string;
};

export function ProjectStatusBadge({
  status,
  label,
  className,
}: ProjectStatusBadgeProps) {
  const tone = getStatusTone(status);

  return (
    <Badge
      variant="outline"
      className={cn(tone.badgeClassName, className)}
    >
      {label}
    </Badge>
  );
}
