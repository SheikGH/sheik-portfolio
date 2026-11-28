import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";

import { GitHubMark } from "@/components/shared/SocialMarks";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { TechBadge } from "@/components/ui/tech-badge";
import type { GitHubRepository } from "@/types/github";
import { cn } from "@/lib/utils";

type RepositoryCardProps = {
  repository: GitHubRepository;
};

export function RepositoryCard({ repository }: RepositoryCardProps) {
  return (
    <article className="flex h-full flex-col gap-4 rounded-xl border border-border/60 bg-card/60 p-5 transition-colors hover:border-brand/35">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-heading text-lg font-semibold tracking-tight break-all">
              {repository.name}
            </h3>
            {repository.featured ? (
              <Badge variant="secondary">Featured</Badge>
            ) : null}
          </div>
          <p className="text-sm text-muted-foreground text-pretty">
            {repository.description}
          </p>
        </div>
        <GitHubMark className="size-5 shrink-0 text-muted-foreground" />
      </div>

      <div className="flex flex-wrap gap-2">
        {repository.technologies.map((tech) => (
          <TechBadge key={tech}>{tech}</TechBadge>
        ))}
      </div>

      <div className="mt-auto flex flex-wrap gap-2 pt-1">
        <a
          href={repository.url}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ size: "sm" }), "gap-1.5")}
        >
          Open repository
          <ArrowUpRightIcon className="size-3.5" aria-hidden />
        </a>
        {repository.relatedProjectSlug ? (
          <Link
            href={`/projects/${repository.relatedProjectSlug}/`}
            className={cn(buttonVariants({ size: "sm", variant: "outline" }))}
          >
            Related project
          </Link>
        ) : null}
      </div>
    </article>
  );
}
