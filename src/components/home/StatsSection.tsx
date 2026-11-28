import { Section } from "@/components/layout/Section";
import { profile } from "@/data/profile";

export function StatsSection() {
  return (
    <Section
      id="achievements"
      eyebrow="Career signals"
      title="Experience that recruiters can scan quickly"
      description="Figures marked as reported achievements come from relevant project contexts and are not claimed for every employer."
    >
      <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {profile.stats.map((stat) => (
          <div
            key={stat.id}
            className="rounded-xl border border-border/60 bg-surface/50 p-5"
          >
            <dt className="text-sm text-muted-foreground">{stat.label}</dt>
            <dd className="mt-2 font-heading text-3xl font-semibold tracking-tight text-foreground">
              {stat.value}
            </dd>
            {stat.reported ? (
              <p className="mt-2 text-xs tracking-wide text-brand uppercase">
                Reported achievement
              </p>
            ) : null}
            {stat.detail ? (
              <p className="mt-2 text-xs text-muted-foreground text-pretty">
                {stat.detail}
              </p>
            ) : null}
          </div>
        ))}
      </dl>
    </Section>
  );
}
