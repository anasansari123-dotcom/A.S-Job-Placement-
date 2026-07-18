import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center bg-surface dark:bg-navy-900">
      <Container className="py-24 text-center">
        <p className="font-display text-8xl font-bold text-gold">404</p>
        <h1 className="mt-4 font-display text-3xl font-bold text-navy dark:text-white">
          Page Not Found
        </h1>
        <p className="mx-auto mt-3 max-w-md text-ink/65 dark:text-slate-300">
          The page you are looking for doesn’t exist or may have been moved.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button href="/" variant="primary">
            Go Home
          </Button>
          <Button href="/contact" variant="outline">
            Contact Us
          </Button>
        </div>
      </Container>
    </section>
  );
}
