import type { Metadata } from "next";

import { RepositoryCard } from "@/components/github/RepositoryCard";
import { PageIntro } from "@/components/layout/PageIntro";
import { Section } from "@/components/layout/Section";
import { GitHubMark } from "@/components/shared/SocialMarks";
import { buttonVariants } from "@/components/ui/button";
import {
  githubProfileUrl,
  githubRepositories,
} from "@/data/github";
import { buildPageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata: Metadata = buildPageMetadata({
  title: "GitHub",
  description:
    "Featured GitHub repositories by Sheik Abdul Khadar, including .NET scaffolding tools and the Student Management System.",
  path: "/github/",
});

export default function GitHubPage() {
  return (
    <div>
      <PageIntro
        eyebrow="GitHub"
        title="Public repositories"
        description="Manually curated repository metadata for static hosting — no GitHub API tokens required. Featured flags are maintained in src/data/github.ts."
        actions={
          <a
            href={githubProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ size: "sm" }), "gap-2")}
          >
            <GitHubMark className="size-4" />
            github.com/SheikGH
          </a>
        }
      />

      <Section
        id="repositories"
        title="Featured repositories"
        description="Known public projects used across the portfolio. Additional repositories can be added to the data module anytime."
      >
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {githubRepositories.map((repository) => (
            <RepositoryCard key={repository.id} repository={repository} />
          ))}
        </div>
      </Section>

      <Section
        id="notes"
        title="Static-friendly GitHub showcase"
        description="This page intentionally avoids live API calls so Cloudflare Pages static export stays simple and secret-free."
        containerSize="narrow"
        className="border-t border-border/50 bg-surface/30"
      >
        <ul className="list-inside list-disc space-y-2 text-sm text-muted-foreground">
          <li>Repository name, description, tags and URL are editable data.</li>
          <li>Featured status is controlled manually.</li>
          <li>
            Optional public GitHub API enrichment can be added later without
            breaking the static build.
          </li>
        </ul>
      </Section>
    </div>
  );
}
