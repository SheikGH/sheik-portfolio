import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

import { cn } from "@/lib/utils";

import { Container } from "./Container";

type SectionProps<T extends ElementType = "section"> = {
  as?: T;
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  containerSize?: "default" | "narrow" | "wide";
  className?: string;
  containerClassName?: string;
  children?: ReactNode;
} & Omit<
  ComponentPropsWithoutRef<T>,
  "as" | "className" | "children" | "title" | "id"
>;

export function Section<T extends ElementType = "section">({
  as,
  id,
  eyebrow,
  title,
  description,
  containerSize = "default",
  className,
  containerClassName,
  children,
  ...props
}: SectionProps<T>) {
  const Component = as ?? "section";
  const headingId = id ? `${id}-heading` : undefined;

  return (
    <Component
      id={id}
      aria-labelledby={title ? headingId : undefined}
      className={cn("section-y", className)}
      {...props}
    >
      <Container size={containerSize} className={containerClassName}>
        {(eyebrow || title || description) && (
          <header className="mb-10 max-w-3xl space-y-3">
            {eyebrow ? (
              <p className="text-sm font-medium tracking-[0.14em] text-brand uppercase">
                {eyebrow}
              </p>
            ) : null}
            {title ? (
              <h2
                id={headingId}
                className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
              >
                {title}
              </h2>
            ) : null}
            {description ? (
              <p className="text-base text-muted-foreground text-pretty sm:text-lg">
                {description}
              </p>
            ) : null}
          </header>
        )}
        {children}
      </Container>
    </Component>
  );
}
