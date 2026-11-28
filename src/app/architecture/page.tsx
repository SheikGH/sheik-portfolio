import type { Metadata } from "next";
import Link from "next/link";

import { ArchitectureTopicCard } from "@/components/architecture/ArchitectureTopicCard";
import { PageIntro } from "@/components/layout/PageIntro";
import { Section } from "@/components/layout/Section";
import { buttonVariants } from "@/components/ui/button";
import { architectureTopics } from "@/data/architecture";
import { buildPageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata: Metadata = buildPageMetadata({
  title: "Architecture",
  description:
    "Architecture showcase covering Clean Architecture, Microservices, CQRS, API Gateway, RAG, MCP, and enterprise AI chatbot patterns.",
  path: "/architecture/",
});

export default function ArchitecturePage() {
  return (
    <div>
      <PageIntro
        eyebrow="Architecture"
        title="How I design enterprise and AI-enabled systems"
        description="Mermaid diagrams for Clean Architecture, Microservices, CQRS, API Gateway, RAG, MCP and enterprise AI chatbot patterns — presented as conceptual examples, not confidential employer blueprints."
        actions={
          <Link
            href="/ai-innovation/"
            className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
          >
            AI Innovation
          </Link>
        }
      />

      <Section
        id="topics"
        title="Architecture topics"
        description="Jump to a topic or scroll the full showcase. Diagrams are zoomable and scrollable on mobile."
      >
        <nav aria-label="Architecture topics" className="mb-10 flex flex-wrap gap-2">
          {architectureTopics.map((topic) => (
            <a
              key={topic.id}
              href={`#${topic.id}`}
              className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
            >
              {topic.title}
            </a>
          ))}
        </nav>

        <div className="space-y-8">
          {architectureTopics.map((topic) => (
            <ArchitectureTopicCard key={topic.id} topic={topic} />
          ))}
        </div>
      </Section>
    </div>
  );
}
