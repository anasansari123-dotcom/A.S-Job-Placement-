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
        <Stagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-5">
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
                      sizes="(max-width: 768px) 100vw, 20vw"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-navy" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent" />
                  {country.code && (
                    <Image
                      src={`https://flagcdn.com/w80/${country.code}.png`}
                      alt={`${country.name} flag`}
                      width={40}
                      height={28}
                      className="absolute left-3 top-3 rounded shadow"
                    />
                  )}
                  <h3 className="absolute bottom-3 left-3 font-display text-lg font-bold text-white">
                    {country.name}
                  </h3>
                </div>
                <div className="p-4">
                  <p className="line-clamp-2 text-xs leading-relaxed text-ink/65 dark:text-slate-300">
                    {country.description}
                  </p>
                  <Link
                    href={`/contact?country=${country.slug}#inquiry`}
                    className="mt-3 inline-block text-sm font-semibold text-gold hover:underline"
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
