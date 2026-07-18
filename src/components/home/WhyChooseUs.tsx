"use client";

import { getIcon } from "@/components/shared/IconMap";
import { FadeIn, Stagger, StaggerItem } from "@/components/shared/Motion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WHY_CHOOSE } from "@/lib/constants";
import { whatsappLink } from "@/lib/utils";

export function WhyChooseUs() {
  return (
    <section className="section-padding relative overflow-hidden bg-surface dark:bg-navy-800/40">
      <div className="pointer-events-none absolute left-0 top-0 h-full w-1 bg-gold-gradient opacity-80" />
      <Container>
        <div className="mb-12 grid items-end gap-8 md:mb-16 lg:grid-cols-[1.2fr_0.8fr]">
          <SectionHeading
            align="left"
            eyebrow="Why Choose Us"
            title="Trusted Partner For Your Global Journey"
            description="Transparent process, expert local guidance, and a proven record helping people from Muzaffarnagar go abroad with confidence."
            className="mb-0"
          />
          <FadeIn className="rounded-3xl bg-navy px-6 py-6 text-white sm:px-8">
            <p className="font-display text-5xl font-bold leading-none text-gold">
              98%
            </p>
            <p className="mt-2 text-sm font-medium text-white/85">
              Visa success rate across categories
            </p>
            <p className="mt-1 text-xs text-white/50">
              Customer satisfaction guaranteed
            </p>
          </FadeIn>
        </div>

        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE.map((item, index) => {
            const Icon = getIcon(item.icon);
            return (
              <StaggerItem key={item.title}>
                <div className="group h-full rounded-2xl border border-navy/8 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-gold/35 hover:shadow-soft-lg dark:border-white/10 dark:bg-navy-800">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold transition group-hover:bg-gold group-hover:text-navy">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-display text-sm font-semibold text-navy/15 dark:text-white/15">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-navy dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/65 dark:text-slate-300">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>

        <FadeIn className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-gold/25 bg-white px-6 py-5 sm:flex-row dark:bg-navy-800">
          <p className="text-center text-sm font-medium text-navy dark:text-white sm:text-left">
            Ready to start? Get a free consultation today.
          </p>
          <Button href={whatsappLink()} variant="gold" size="sm">
            Talk on WhatsApp
          </Button>
        </FadeIn>
      </Container>
    </section>
  );
}
