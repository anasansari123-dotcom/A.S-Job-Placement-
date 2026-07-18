"use client";

import { STATS } from "@/lib/constants";
import { AnimatedCounter } from "@/components/shared/AnimatedCounter";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Globe2, Plane, ShieldCheck } from "lucide-react";
import Image from "next/image";

const floating = [
  { icon: Plane, label: "Air Tickets" },
  { icon: Globe2, label: "15+ Countries" },
  { icon: ShieldCheck, label: "98% Success" },
];

export function Hero() {
  return (
    <section className="relative w-full max-w-full overflow-x-hidden">
      {/* Fixed min-heights — 100svh was causing width jitter when mobile chrome resizes */}
      <div className="relative flex w-full min-h-[560px] flex-col justify-center sm:min-h-[640px] md:min-h-[720px] lg:min-h-[800px]">
        <Image
          src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=2400&q=90"
          alt="Global travel and career opportunities"
          fill
          priority
          quality={90}
          className="object-cover object-[center_35%] sm:object-center"
          sizes="100vw"
        />
        {/* Light overlay — keeps photo clear, text readable on the left */}
        <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(7,16,40,0.55)_0%,rgba(11,31,77,0.28)_48%,rgba(11,31,77,0.18)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(7,16,40,0.35)_0%,transparent_40%)]" />

        <Container className="relative z-10 w-full max-w-7xl pb-28 pt-24 sm:pb-20 sm:pt-28 md:pb-16">
          <div className="grid w-full items-center gap-8 xl:grid-cols-[minmax(0,1fr)_280px] xl:gap-10">
            <div className="min-w-0 max-w-full">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold sm:mb-4 sm:text-sm sm:tracking-[0.25em]">
                AS Job Placement & Finance
              </p>
              <h1 className="max-w-full break-words font-display text-[1.75rem] font-bold leading-[1.15] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)] sm:text-4xl md:text-5xl lg:text-6xl xl:text-[3.5rem] xl:leading-[1.15]">
                Your Gateway To{" "}
                <span className="text-gradient-gold">Global Career</span> &
                Travel Opportunities
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/90 drop-shadow-sm sm:mt-6 sm:text-base md:text-lg">
                <span className="sm:hidden">
                  Trusted visa, passport, work permit & overseas placement
                  support — your career, our support.
                </span>
                <span className="hidden sm:inline">
                  Trusted Visa Assistance, Passport Services, Work Permits, Air
                  Ticket Booking, Hotel Reservations, Emigration Services and
                  Immigration Consultation — your career, our support.
                </span>
              </p>
              <div className="mt-6 flex w-full max-w-full flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-4">
                <Button
                  href="/contact#inquiry"
                  variant="gold"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  Apply Now
                </Button>
                <Button
                  href="/contact"
                  variant="outline"
                  size="lg"
                  className="w-full border-white/40 text-white hover:bg-white hover:text-navy sm:w-auto"
                >
                  Book Consultation
                </Button>
              </div>

              <div className="mt-5 flex max-w-full flex-wrap gap-2 xl:hidden">
                {floating.map((item) => {
                  const Icon = item.icon;
                  return (
                    <span
                      key={item.label}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md"
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0 text-gold" />
                      {item.label}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="hidden min-w-0 xl:flex xl:flex-col xl:items-end xl:gap-5">
              {floating.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex w-full max-w-[240px] items-center gap-3 rounded-2xl border border-white/25 bg-white/12 px-4 py-3.5 text-white shadow-glass backdrop-blur-md"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold/25 text-gold">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-sm font-semibold tracking-wide">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid w-full grid-cols-2 gap-2.5 sm:mt-12 sm:gap-4 md:mt-14 md:grid-cols-4 md:gap-6">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="min-w-0 rounded-xl border border-white/15 bg-white/10 p-3 backdrop-blur-md sm:rounded-2xl sm:p-4 md:p-5"
              >
                <p className="font-display text-xl font-bold text-gold sm:text-2xl md:text-3xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-0.5 text-[10px] leading-snug text-white/70 sm:mt-1 sm:text-xs md:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}
