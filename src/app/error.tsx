"use client";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="flex min-h-[70vh] items-center">
      <Container className="py-24 text-center">
        <p className="font-display text-8xl font-bold text-navy dark:text-gold">
          500
        </p>
        <h1 className="mt-4 font-display text-3xl font-bold text-navy dark:text-white">
          Something Went Wrong
        </h1>
        <p className="mx-auto mt-3 max-w-md text-ink/65 dark:text-slate-300">
          An unexpected error occurred. Please try again or contact our team.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button onClick={reset} variant="gold">
            Try Again
          </Button>
          <Button href="/" variant="outline">
            Go Home
          </Button>
        </div>
      </Container>
    </section>
  );
}
