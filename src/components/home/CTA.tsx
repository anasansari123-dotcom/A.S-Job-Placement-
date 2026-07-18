"use client";

import { FadeIn } from "@/components/shared/Motion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { whatsappLink } from "@/lib/utils";

export function CTA() {
  return (
    <section className="section-padding relative overflow-hidden bg-navy">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-0 h-64 w-64 rounded-full bg-gold/20 blur-3xl" />
        <div className="absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
      </div>
      <Container className="relative text-center">
        <FadeIn>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
            Ready To Begin?
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-white md:text-5xl">
            Need Visa Assistance?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/75">
            Book a free consultation with our experts today. Transparent
            guidance, fast processing, and dedicated support every step of the
            way.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button href="/contact#inquiry" variant="gold" size="lg">
              Apply Now
            </Button>
            <Button
              href={whatsappLink("Hi, I want to book a free consultation.")}
              variant="outline"
              size="lg"
              className="border-white/40 text-white hover:bg-white hover:text-navy"
            >
              Book Free Consultation
            </Button>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
