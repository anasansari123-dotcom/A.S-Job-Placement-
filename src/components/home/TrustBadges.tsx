"use client";

import { FadeIn } from "@/components/shared/Motion";
import { Container } from "@/components/ui/Container";
import { Award, BadgeCheck, Lock, Star } from "lucide-react";

const badges = [
  { icon: BadgeCheck, label: "Verified Consultancy" },
  { icon: Star, label: "Google Reviews 4.9★" },
  { icon: Lock, label: "Secure & Confidential" },
  { icon: Award, label: "98% Success Rate" },
];

export function TrustBadges() {
  return (
    <section className="border-y border-navy/5 bg-white py-8 dark:border-white/5 dark:bg-navy-900">
      <Container>
        <FadeIn>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {badges.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center justify-center gap-3 text-navy dark:text-white"
              >
                <Icon className="h-5 w-5 text-gold" />
                <span className="text-sm font-semibold">{label}</span>
              </div>
            ))}
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
