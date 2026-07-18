"use client";

import { PROCESS_STEPS } from "@/lib/constants";
import { FadeIn, Stagger, StaggerItem } from "@/components/shared/Motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowDown } from "lucide-react";

export function ProcessTimeline() {
  return (
    <section className="section-padding bg-white dark:bg-navy-900">
      <Container>
        <SectionHeading
          eyebrow="Our Process"
          title="Simple Steps To Your Destination"
          description="A clear, transparent journey from free consultation to successful travel."
        />
        <Stagger className="mx-auto max-w-3xl">
          {PROCESS_STEPS.map((step, i) => (
            <StaggerItem key={step.step}>
              <div className="relative flex gap-5 pb-2">
                <div className="flex flex-col items-center">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-navy font-display text-lg font-bold text-gold shadow-soft">
                    {step.step}
                  </div>
                  {i < PROCESS_STEPS.length - 1 && (
                    <div className="my-2 flex flex-col items-center text-gold/60">
                      <div className="h-8 w-px bg-gradient-to-b from-gold to-transparent" />
                      <ArrowDown className="h-4 w-4" />
                    </div>
                  )}
                </div>
                <div className="pb-8 pt-2">
                  <h3 className="font-display text-xl font-semibold text-navy dark:text-white">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink/65 dark:text-slate-300 md:text-base">
                    {step.description}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <FadeIn className="mt-4 text-center">
          <p className="text-sm text-gold">Free Consultation → Travel Ready</p>
        </FadeIn>
      </Container>
    </section>
  );
}
