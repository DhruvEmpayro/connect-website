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
    <section className="section-shell">
      <Container className="max-w-xl text-center">
        <h1 className="heading-display text-3xl font-bold text-navy">
          Something went wrong
        </h1>
        <p className="mt-3 text-muted">
          An unexpected error occurred while loading this page.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Button type="button" onClick={reset}>
            Try again
          </Button>
          <Button href="/" variant="outline">
            Go home
          </Button>
        </div>
      </Container>
    </section>
  );
}
