"use client";

import { getIcon } from "@/components/shared/IconMap";
import { Stagger, StaggerItem } from "@/components/shared/Motion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ServiceItem } from "@/lib/content";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export function ServicesGrid({
  services,
  limit,
  showAllLink = true,
}: {
  services: ServiceItem[];
  limit?: number;
  showAllLink?: boolean;
}) {
  const items = limit ? services.slice(0, limit) : services;

  return (
    <section className="section-padding relative overflow-hidden bg-white dark:bg-navy-900">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-surface to-transparent dark:from-navy-800/30" />
      <Container className="relative">
        <SectionHeading
          eyebrow="Our Services"
          title="Complete Travel & Immigration Solutions"
          description="Visas, passports, work permits, air tickets, and more — one trusted desk for every step abroad."
        />

        <Stagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {items.map((service, index) => {
            const Icon = getIcon(service.icon);
            return (
              <StaggerItem key={service.slug}>
                <Link
                  href={service.href}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-navy/8 bg-surface/80 p-6 transition duration-300 hover:-translate-y-1 hover:border-gold/40 hover:bg-white hover:shadow-soft-lg dark:border-white/10 dark:bg-navy-800/80 dark:hover:bg-navy-800"
                >
                  <div className="mb-5 flex items-start justify-between gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-gold shadow-soft transition group-hover:bg-gold-gradient group-hover:text-navy">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-navy/10 text-navy/40 transition group-hover:border-gold/40 group-hover:bg-gold/10 group-hover:text-gold dark:border-white/15 dark:text-white/40">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
                    Service {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="font-display text-xl font-semibold text-navy transition group-hover:text-navy dark:text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/65 dark:text-slate-300">
                    {service.description}
                  </p>
                  <span className="mt-5 text-sm font-semibold text-navy/50 transition group-hover:text-gold dark:text-white/50">
                    Explore service
                  </span>
                </Link>
              </StaggerItem>
            );
          })}
        </Stagger>

        {showAllLink && limit && (
          <div className="mt-10 flex flex-col items-center gap-3 text-center">
            <Button href="/services" variant="primary">
              View All Services
            </Button>
            <p className="text-xs text-ink/45 dark:text-slate-500">
              Visa · Passport · Work Permit · PR · Tickets · More
            </p>
          </div>
        )}
      </Container>
    </section>
  );
}
