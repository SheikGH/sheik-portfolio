import { getStatusTone } from "@/lib/projects";
import type { ProjectStatus } from "@/types/project";

type ProjectStatusNoticeProps = {
  status: ProjectStatus;
};

export function ProjectStatusNotice({ status }: ProjectStatusNoticeProps) {
  const tone = getStatusTone(status);

  if (!tone.notice) {
    return null;
  }

  return (
    <aside
      className="rounded-xl border border-border/60 bg-surface/60 px-4 py-3 text-sm text-muted-foreground text-pretty"
      role="note"
    >
      {tone.notice}
    </aside>
  );
}
