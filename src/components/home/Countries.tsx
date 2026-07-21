"use client";

import { Stagger, StaggerItem } from "@/components/shared/Motion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { CountryItem } from "@/lib/content";
import Image from "next/image";
import Link from "next/link";

export function Countries({ countries }: { countries: CountryItem[] }) {
  return (
    <section className="section-padding bg-surface dark:bg-navy-800/40">
      <Container>
        <SectionHeading
          eyebrow="Countries We Serve"
          title="Explore Opportunities Worldwide"
          description="Expert guidance for study, work, and travel across top global destinations."
        />
        <Stagger className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5">
          {countries.map((country) => (
            <StaggerItem key={country.slug}>
              <article className="group overflow-hidden rounded-2xl border border-navy/8 bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-soft-lg dark:border-white/10 dark:bg-navy-800">
                <div className="relative aspect-[4/3] overflow-hidden">
                  {country.image ? (
                    <Image
                      src={country.image}
                      alt={country.name}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 50vw, (max-width: 1280px) 25vw, 20vw"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-navy" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent" />
                  {country.code && (
                    <Image
                      src={`https://flagcdn.com/w80/${country.code}.png`}
                      alt={`${country.name} flag`}
                      width={36}
                      height={24}
                      className="absolute left-2.5 top-2.5 rounded shadow sm:left-3 sm:top-3"
                    />
                  )}
                  <h3 className="absolute bottom-2.5 left-2.5 font-display text-sm font-bold text-white sm:bottom-3 sm:left-3 sm:text-lg">
                    {country.name}
                  </h3>
                </div>
                <div className="p-3 sm:p-4">
                  <p className="line-clamp-2 text-[11px] leading-relaxed text-ink/65 dark:text-slate-300 sm:text-xs">
                    {country.description}
                  </p>
                  <Link
                    href={`/contact?country=${country.slug}#inquiry`}
                    className="mt-2.5 inline-block text-xs font-semibold text-gold hover:underline sm:mt-3 sm:text-sm"
                  >
                    Apply Now →
                  </Link>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
        <div className="mt-10 text-center">
          <Button href="/contact#inquiry" variant="gold">
            Start Your Application
          </Button>
        </div>
      </Container>
    </section>
  );
}
