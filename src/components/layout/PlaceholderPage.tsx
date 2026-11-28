import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

import { PageIntro } from "./PageIntro";
import { Section } from "./Section";

type PlaceholderPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  phaseNote: string;
};

export function PlaceholderPage({
  eyebrow,
  title,
  description,
  phaseNote,
}: PlaceholderPageProps) {
  return (
    <>
      <PageIntro eyebrow={eyebrow} title={title} description={description} />
      <Section
        title="Coming in a later phase"
        description={phaseNote}
        containerSize="narrow"
      >
        <Card className="border-border/60 bg-card/70">
          <CardHeader>
            <CardTitle>Layout ready</CardTitle>
            <CardDescription>
              Header, footer, and navigation are active. Content arrives in the
              next implementation phases.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            <Link href="/" className={cn(buttonVariants({ variant: "default" }))}>
              Back to Home
            </Link>
            <Link
              href="/contact/"
              className={cn(buttonVariants({ variant: "outline" }))}
            >
              Contact
            </Link>
          </CardContent>
        </Card>
      </Section>
    </>
  );
}
