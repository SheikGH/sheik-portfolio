"use client";

import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TechBadge } from "@/components/ui/tech-badge";
import { skillCategories, skills } from "@/data/skills";
import type { SkillCategoryId } from "@/types/skill";
import { cn } from "@/lib/utils";

type FilterId = "all" | SkillCategoryId;

export function SkillsExplorer() {
  const [active, setActive] = useState<FilterId>("all");

  const visibleCategories = useMemo(() => {
    if (active === "all") {
      return skillCategories;
    }

    return skillCategories.filter((category) => category.id === active);
  }, [active]);

  return (
    <div className="space-y-10">
      <div
        role="toolbar"
        aria-label="Filter skills by category"
        className="flex flex-wrap gap-2"
      >
        <Button
          size="sm"
          variant={active === "all" ? "default" : "outline"}
          onClick={() => setActive("all")}
          aria-pressed={active === "all"}
        >
          All
        </Button>
        {skillCategories.map((category) => (
          <Button
            key={category.id}
            size="sm"
            variant={active === category.id ? "default" : "outline"}
            onClick={() => setActive(category.id)}
            aria-pressed={active === category.id}
          >
            {category.label}
          </Button>
        ))}
      </div>

      <div className="space-y-10">
        {visibleCategories.map((category) => {
          const categorySkills = skills.filter(
            (skill) => skill.categoryId === category.id
          );

          return (
            <section
              key={category.id}
              aria-labelledby={`skills-${category.id}`}
              className="space-y-4"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2
                    id={`skills-${category.id}`}
                    className="font-heading text-2xl font-semibold tracking-tight"
                  >
                    {category.label}
                  </h2>
                  <Badge variant="secondary">{categorySkills.length}</Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  {category.description}
                </p>
              </div>

              <ul className="grid gap-3 sm:grid-cols-2">
                {categorySkills.map((skill) => (
                  <li
                    key={skill.id}
                    className={cn(
                      "rounded-xl border border-border/60 bg-card/50 p-4",
                      skill.featured && "border-brand/30"
                    )}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <TechBadge>{skill.name}</TechBadge>
                      {skill.featured ? (
                        <span className="text-[11px] tracking-wide text-brand uppercase">
                          Featured
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-3 text-sm text-muted-foreground text-pretty">
                      {skill.description}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
