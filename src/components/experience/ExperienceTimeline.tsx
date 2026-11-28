import { TechBadge } from "@/components/ui/tech-badge";
import { Badge } from "@/components/ui/badge";
import { getOrderedExperience } from "@/data/experience";
import type { ExperienceEntry } from "@/types/experience";

function formatPeriod(entry: ExperienceEntry): string {
  if (!entry.datesVerified || (!entry.startDate && !entry.endDate)) {
    return "Dates TBD";
  }

  return `${entry.startDate ?? "TBD"} – ${entry.endDate ?? "TBD"}`;
}

export function ExperienceTimeline() {
  const entries = getOrderedExperience();

  return (
    <ol className="relative space-y-0 border-l border-border/70 ml-3 sm:ml-4">
      {entries.map((entry) => (
        <li key={entry.id} className="relative pb-12 pl-8 last:pb-0">
          <span
            aria-hidden
            className="absolute top-1.5 -left-[5px] size-2.5 rounded-full bg-brand ring-4 ring-background"
          />

          <div className="space-y-4 rounded-xl border border-border/60 bg-card/50 p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <h2 className="font-heading text-xl font-semibold tracking-tight">
                  {entry.organization}
                </h2>
                <p className="text-sm text-foreground/90">
                  {entry.role ?? "Role TBD"}
                  {entry.location ? ` · ${entry.location}` : ""}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge
                  variant={
                    entry.employmentStatus === "current" ? "default" : "secondary"
                  }
                >
                  {entry.employmentStatus === "current" ? "Current" : "Previous"}
                </Badge>
                <Badge variant="outline">{formatPeriod(entry)}</Badge>
              </div>
            </div>

            <p className="text-sm text-muted-foreground text-pretty">
              {entry.summary}
            </p>

            {entry.projectAssociation ? (
              <p className="text-sm">
                <span className="font-medium text-foreground">Project: </span>
                <span className="text-muted-foreground">
                  {entry.projectAssociation}
                </span>
              </p>
            ) : null}

            {entry.responsibilities.length > 0 ? (
              <div>
                <h3 className="mb-2 text-sm font-medium text-foreground">
                  Responsibilities
                </h3>
                <ul className="list-inside list-disc space-y-1.5 text-sm text-muted-foreground">
                  {entry.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            {entry.technologies.length > 0 ? (
              <div>
                <h3 className="mb-2 text-sm font-medium text-foreground">
                  Technologies
                </h3>
                <div className="flex flex-wrap gap-2">
                  {entry.technologies.map((tech) => (
                    <TechBadge key={tech}>{tech}</TechBadge>
                  ))}
                </div>
              </div>
            ) : null}

            {entry.achievements.length > 0 ? (
              <div>
                <h3 className="mb-2 text-sm font-medium text-foreground">
                  Achievements
                </h3>
                <ul className="list-inside list-disc space-y-1.5 text-sm text-muted-foreground">
                  {entry.achievements.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            {!entry.datesVerified ? (
              <p className="text-xs text-brand">
                Dates and detailed role information are configurable pending
                confirmation.
              </p>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
