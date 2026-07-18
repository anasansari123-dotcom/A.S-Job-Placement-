"use client";

import { getIcon } from "@/components/shared/IconMap";
import { Stagger, StaggerItem } from "@/components/shared/Motion";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ServiceItem } from "@/lib/content";
import { ArrowRight } from "lucide-react";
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
    <section className="section-padding bg-white dark:bg-navy-900">
      <Container>
        <SectionHeading
          eyebrow="Our Services"
          title="Complete Travel & Immigration Solutions"
          description="From visas and passports to work permits and air tickets — everything under one trusted roof."
        />
        <Stagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {items.map((service) => {
            const Icon = getIcon(service.icon);
            return (
              <StaggerItem key={service.slug}>
                <Card className="group h-full">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-gradient text-navy shadow-gold transition group-hover:scale-105">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-navy dark:text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/65 dark:text-slate-300">
                    {service.description}
                  </p>
                  <Link
                    href={service.href}
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-gold transition group-hover:gap-2"
                  >
                    Read More <ArrowRight className="h-4 w-4" />
                  </Link>
                </Card>
              </StaggerItem>
            );
          })}
        </Stagger>
        {showAllLink && limit && (
          <div className="mt-10 text-center">
            <Button href="/services" variant="outline">
              View All Services
            </Button>
          </div>
        )}
      </Container>
    </section>
  );
}
