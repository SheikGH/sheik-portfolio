import { MermaidDiagram } from "@/components/architecture/MermaidDiagram";
import { Badge } from "@/components/ui/badge";
import { TechBadge } from "@/components/ui/tech-badge";
import type { ArchitectureTopic } from "@/types/architecture";

type ArchitectureTopicCardProps = {
  topic: ArchitectureTopic;
};

export function ArchitectureTopicCard({ topic }: ArchitectureTopicCardProps) {
  return (
    <article
      id={topic.id}
      className="scroll-mt-24 space-y-6 rounded-2xl border border-border/60 bg-card/40 p-5 sm:p-7"
    >
      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="font-heading text-2xl font-semibold tracking-tight">
            {topic.title}
          </h2>
          {topic.conceptual ? (
            <Badge variant="outline">Conceptual example</Badge>
          ) : null}
        </div>
        <p className="max-w-3xl text-muted-foreground text-pretty">
          {topic.summary}
        </p>
      </header>

      <MermaidDiagram chart={topic.mermaid} title={topic.title} />

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="space-y-3">
          <h3 className="text-sm font-medium text-foreground">
            Technology labels
          </h3>
          <div className="flex flex-wrap gap-2">
            {topic.technologies.map((tech) => (
              <TechBadge key={tech}>{tech}</TechBadge>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="text-sm font-medium text-foreground">Advantages</h3>
          <ul className="list-inside list-disc space-y-1.5 text-sm text-muted-foreground">
            {topic.advantages.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>

      <section className="rounded-xl border border-border/50 bg-surface/40 px-4 py-3">
        <h3 className="text-sm font-medium text-foreground">
          Real-world usage notes
        </h3>
        <p className="mt-2 text-sm text-muted-foreground text-pretty">
          {topic.realWorldUsage}
        </p>
      </section>
    </article>
  );
}
