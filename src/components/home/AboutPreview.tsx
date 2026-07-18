"use client";

import { SITE } from "@/lib/constants";
import { FadeIn } from "@/components/shared/Motion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CheckCircle2 } from "lucide-react";
import Image from "next/image";

const points = [
  "Travel, Visa & Immigration Consultancy",
  "Passport & Work Permit Expertise",
  "Overseas Placement Guidance",
  "Transparent Finance Support",
];

export function AboutPreview() {
  return (
    <section className="section-padding bg-white dark:bg-navy-900">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeIn className="relative overflow-hidden pb-8">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
              <Image
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900&q=80"
                alt="Professional consultation at AS Job Placement"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
            </div>
            <div className="absolute bottom-0 left-4 max-w-[200px] rounded-2xl border border-gold/30 bg-navy p-4 text-white shadow-soft-lg sm:left-auto sm:right-4 sm:max-w-[220px] sm:p-5">
              <p className="font-display text-3xl font-bold text-gold">15+</p>
              <p className="text-sm text-white/80">Years of combined expertise</p>
            </div>
          </FadeIn>

          <FadeIn>
            <SectionHeading
              align="left"
              eyebrow="About Us"
              title="Building Global Careers With Trust"
              className="mb-6"
            />
            <p className="text-base leading-relaxed text-ink/70 dark:text-slate-300 md:text-lg">
              {SITE.name} is a trusted travel, visa & immigration consultancy
              based in Muzaffarnagar. We help individuals and families achieve
              their dreams of studying, working, and settling abroad with
              end-to-end professional support.
            </p>
            <ul className="mt-6 space-y-3">
              {points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-ink dark:text-slate-200">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button href="/about" variant="primary">
                Read More
              </Button>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
