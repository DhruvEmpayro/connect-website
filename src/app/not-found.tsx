import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SceneJumper } from "@/components/ui/SceneJumper";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="section-shell overflow-x-clip">
      <Container className="relative max-w-xl pb-36 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.12em] text-primary">
          404
        </p>
        <h1 className="heading-display mt-3 text-4xl font-bold text-navy">
          Page not found
        </h1>
        <p className="mt-4 text-muted">
          The page you are looking for does not exist or may have moved.
        </p>
        <div data-jump className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/">Go home</Button>
          <Button href="/contact" variant="outline">
            Contact us
          </Button>
        </div>
        <SceneJumper scene="lost" />
      </Container>
    </section>
  );
}
