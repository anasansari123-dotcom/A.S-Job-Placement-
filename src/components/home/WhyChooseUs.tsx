"use client";

import { WHY_CHOOSE } from "@/lib/constants";
import { getIcon } from "@/components/shared/IconMap";
import { FadeIn, Stagger, StaggerItem } from "@/components/shared/Motion";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function WhyChooseUs() {
  return (
    <section className="section-padding bg-surface dark:bg-navy-800/40">
      <Container>
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Trusted Partner For Your Global Journey"
          description="Premium consultancy with transparent processes, expert guidance, and a proven success record."
        />
        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {WHY_CHOOSE.map((item) => {
            const Icon = getIcon(item.icon);
            return (
              <StaggerItem key={item.title}>
                <Card className="h-full">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-navy/5 text-navy dark:bg-gold/10 dark:text-gold">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-navy dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/65 dark:text-slate-300">
                    {item.description}
                  </p>
                </Card>
              </StaggerItem>
            );
          })}
        </Stagger>
        <FadeIn className="mt-10 text-center">
          <p className="text-sm text-ink/50 dark:text-slate-400">
            High Visa Success Rate · Customer Satisfaction Guaranteed
          </p>
        </FadeIn>
      </Container>
    </section>
  );
}
