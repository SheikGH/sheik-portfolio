import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <div className="flex flex-1 items-center">
      <Container className="py-20 text-center">
        <p className="text-sm font-medium tracking-[0.14em] text-brand uppercase">
          404
        </p>
        <h1 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
          Page not found
        </h1>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">
          The page you requested is not part of this portfolio. Use the
          navigation or return home.
        </p>
        <Link
          href="/"
          className={cn(buttonVariants({ size: "lg" }), "mt-8 inline-flex")}
        >
          Back to Home
        </Link>
      </Container>
    </div>
  );
}
