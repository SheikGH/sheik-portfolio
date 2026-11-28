import { Badge } from "@/components/ui/badge";
import type { AiCapabilityStatus } from "@/types/architecture";
import { cn } from "@/lib/utils";

const statusStyles: Record<AiCapabilityStatus, string> = {
  implemented:
    "border-emerald-400/30 bg-emerald-400/10 text-emerald-100 hover:bg-emerald-400/15",
  learning:
    "border-sky-400/30 bg-sky-400/10 text-sky-100 hover:bg-sky-400/15",
  planned:
    "border-violet-400/30 bg-violet-400/10 text-violet-100 hover:bg-violet-400/15",
};

const statusLabels: Record<AiCapabilityStatus, string> = {
  implemented: "Implemented",
  learning: "Learning / experiment",
  planned: "Planned",
};

type AiStatusBadgeProps = {
  status: AiCapabilityStatus;
  className?: string;
};

export function AiStatusBadge({ status, className }: AiStatusBadgeProps) {
  return (
    <Badge variant="outline" className={cn(statusStyles[status], className)}>
      {statusLabels[status]}
    </Badge>
  );
}
