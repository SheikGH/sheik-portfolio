import type { Metadata } from "next";
import Link from "next/link";

import { AiStatusBadge } from "@/components/ai/AiStatusBadge";
import { PageIntro } from "@/components/layout/PageIntro";
import { Section } from "@/components/layout/Section";
import { buttonVariants } from "@/components/ui/button";
import { architectureTopics } from "@/data/architecture";
import { aiInnovation } from "@/data/ai-innovation";
import { buildPageMetadata } from "@/lib/metadata";
import type { AiCapabilityStatus } from "@/types/architecture";
import { cn } from "@/lib/utils";

function architectureTitle(topicId: string): string {
  return (
    architectureTopics.find((topic) => topic.id === topicId)?.title ?? topicId
  );
}

export const metadata: Metadata = buildPageMetadata({
  title: "AI Innovation",
  description:
    "AI application development journey covering Generative AI, RAG, MCP, chatbots, NLP, and AI-assisted engineering — with honest status labels.",
  path: "/ai-innovation/",
});

const statusOrder: AiCapabilityStatus[] = [
  "implemented",
  "learning",
  "planned",
];

const sectionCopy: Record<
  AiCapabilityStatus,
  { title: string; description: string }
> = {
  implemented: {
    title: "Implemented capabilities",
    description:
      "Practices already used in delivery workflows and tooling — not speculative claims.",
  },
  learning: {
    title: "Learning experiments",
    description:
      "Hands-on exploration and implementation projects. Valuable experience, clearly labeled as learning.",
  },
  planned: {
    title: "Planned capabilities",
    description:
      "Roadmap ideas and program initiatives that should not be read as finished production features.",
  },
};

export default function AiInnovationPage() {
  return (
    <div>
      <PageIntro
        eyebrow="AI & Innovation"
        title="Practical AI for enterprise applications"
        description={aiInnovation.intro}
        actions={
          <Link
            href="/architecture/"
            className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
          >
            View architecture diagrams
          </Link>
        }
      />

      <Section
        id="enterprise-angle"
        title="Enhancing traditional enterprise apps with AI"
        description={aiInnovation.enterpriseAngle}
      >
        <aside
          className="rounded-xl border border-border/60 bg-surface/50 px-4 py-3 text-sm text-muted-foreground text-pretty"
          role="note"
        >
          {aiInnovation.positioningNote}
        </aside>
      </Section>

      {statusOrder.map((status) => {
        const items = aiInnovation.capabilities.filter(
          (capability) => capability.status === status
        );
        const copy = sectionCopy[status];

        return (
          <Section
            key={status}
            id={status}
            title={copy.title}
            description={copy.description}
            className={
              status === "learning"
                ? "border-y border-border/50 bg-surface/30"
                : undefined
            }
          >
            <div className="grid gap-4 md:grid-cols-2">
              {items.map((capability) => (
                <article
                  key={capability.id}
                  className="space-y-3 rounded-xl border border-border/60 bg-card/50 p-5"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-heading text-lg font-semibold tracking-tight">
                      {capability.title}
                    </h3>
                    <AiStatusBadge status={capability.status} />
                  </div>
                  <p className="text-sm text-muted-foreground text-pretty">
                    {capability.summary}
                  </p>
                  <p className="text-sm text-foreground/90 text-pretty">
                    <span className="font-medium">Business value: </span>
                    {capability.businessValue}
                  </p>
                  {capability.relatedTopics && capability.relatedTopics.length > 0 ? (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {capability.relatedTopics.map((topicId) => (
                        <Link
                          key={topicId}
                          href={`/architecture/#${topicId}`}
                          className={cn(
                            buttonVariants({ variant: "ghost", size: "sm" })
                          )}
                        >
                          {architectureTitle(topicId)}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </article>
              ))}
            </div>
          </Section>
        );
      })}

      <Section
        id="examples"
        title="Practical examples"
        description="Business-focused scenarios that show where AI helps — each with an honest status."
      >
        <ul className="space-y-4">
          {aiInnovation.examples.map((example, index) => (
            <li
              key={example.id}
              className="flex flex-col gap-3 rounded-xl border border-border/60 bg-card/40 p-5 sm:flex-row sm:items-start sm:justify-between"
            >
              <div className="space-y-2">
                <p className="text-xs tracking-wide text-brand uppercase">
                  Example {index + 1}
                </p>
                <h3 className="font-heading text-lg font-semibold tracking-tight">
                  {example.title}
                </h3>
                <p className="text-sm text-muted-foreground text-pretty">
                  {example.description}
                </p>
              </div>
              <AiStatusBadge status={example.status} />
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
