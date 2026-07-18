"use client";

import { FadeIn } from "@/components/shared/Motion";
import { Container } from "@/components/ui/Container";
import { Award, BadgeCheck, Lock, Star } from "lucide-react";

const badges = [
  { icon: BadgeCheck, label: "Verified Consultancy", sub: "Trusted local experts" },
  { icon: Star, label: "Google Reviews 4.9★", sub: "Rated by real clients" },
  { icon: Lock, label: "Secure & Confidential", sub: "Your data stays private" },
  { icon: Award, label: "98% Success Rate", sub: "Across visa categories" },
];

export function TrustBadges() {
  return (
    <section className="relative overflow-hidden border-y border-navy/8 bg-navy py-7 sm:py-9">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.14),transparent_55%)]" />
      <Container className="relative">
        <FadeIn>
          <div className="grid grid-cols-2 gap-5 md:grid-cols-4 md:gap-0">
            {badges.map(({ icon: Icon, label, sub }, i) => (
              <div
                key={label}
                className={`flex items-start gap-3 md:items-center md:justify-center md:px-5 ${
                  i > 0 ? "md:border-l md:border-white/12" : ""
                }`}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold/15 text-gold ring-1 ring-gold/30">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold leading-snug text-white sm:text-[15px]">
                    {label}
                  </p>
                  <p className="mt-0.5 hidden text-xs text-white/55 sm:block">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
