"use client";

import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/shared/Motion";
import Link from "next/link";

interface PageHeroProps {
  title: string;
  description?: string;
  breadcrumbs?: { label: string; href?: string }[];
}

export function PageHero({ title, description, breadcrumbs }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-navy-gradient pb-10 pt-24 sm:pb-14 sm:pt-28 md:pb-20 md:pt-36">
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <div className="absolute -right-20 top-10 h-72 w-72 rounded-full bg-gold/20 blur-3xl" />
        <div className="absolute -left-16 bottom-0 h-56 w-56 rounded-full bg-accent/10 blur-3xl" />
      </div>
      <Container className="relative">
        {breadcrumbs && (
          <FadeIn>
            <nav
              aria-label="Breadcrumb"
              className="mb-3 flex flex-wrap items-center gap-y-1 text-xs text-white/60 sm:mb-4 sm:text-sm"
            >
              {breadcrumbs.map((crumb, i) => (
                <span key={crumb.label} className="inline-flex items-center">
                  {crumb.href ? (
                    <Link href={crumb.href} className="hover:text-gold">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-gold">{crumb.label}</span>
                  )}
                  {i < breadcrumbs.length - 1 && (
                    <span className="mx-2 text-white/30">/</span>
                  )}
                </span>
              ))}
            </nav>
          </FadeIn>
        )}
        <FadeIn delay={0.05}>
          <h1 className="font-display text-2xl font-bold leading-tight text-white sm:text-3xl md:text-5xl">
            {title}
          </h1>
        </FadeIn>
        {description && (
          <FadeIn delay={0.1}>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75 sm:mt-4 sm:text-base md:text-lg">
              {description}
            </p>
          </FadeIn>
        )}
      </Container>
    </section>
  );
}
