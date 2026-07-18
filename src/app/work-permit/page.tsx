import { CTA } from "@/components/home/CTA";
import { InquiryForm } from "@/components/shared/InquiryForm";
import { FadeIn, Stagger, StaggerItem } from "@/components/shared/Motion";
import { PageHero } from "@/components/shared/PageHero";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/shared/JsonLd";
import {
  PAGE_SEO,
  breadcrumbJsonLd,
  buildPageMetadata,
  serviceJsonLd,
} from "@/lib/seo";
import type { Metadata } from "next";
import Image from "next/image";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata(PAGE_SEO.workPermit);

const countries = [
  { name: "Canada", code: "ca" },
  { name: "Germany", code: "de" },
  { name: "Romania", code: "ro" },
  { name: "Poland", code: "pl" },
  { name: "Saudi Arabia", code: "sa" },
  { name: "UAE", code: "ae" },
];

const benefits = [
  "Legal employment abroad",
  "Competitive salary packages",
  "Pathway to PR (select countries)",
  "Family sponsorship options",
  "Career growth & global exposure",
];

export default function WorkPermitPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Work Permit", path: "/work-permit" },
        ])}
      />
      <JsonLd
        data={serviceJsonLd(
          "Work Permit Consultant Muzaffarnagar",
          PAGE_SEO.workPermit.description,
          "/work-permit"
        )}
      />
      <PageHero
        title="Work Permit"
        description="Overseas work permit assistance with eligibility checks, documentation, and employer coordination."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Work Permit" },
        ]}
      />

      <section className="section-padding">
        <Container>
          <SectionHeading eyebrow="Countries" title="Work Permit Destinations" />
          <Stagger className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {countries.map((c) => (
              <StaggerItem key={c.code}>
                <Card className="flex flex-col items-center py-6 text-center">
                  <Image
                    src={`https://flagcdn.com/w80/${c.code}.png`}
                    alt={c.name}
                    width={48}
                    height={32}
                    className="rounded shadow"
                  />
                  <p className="mt-3 font-semibold text-navy dark:text-white">
                    {c.name}
                  </p>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="section-padding bg-surface dark:bg-navy-800/40">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <FadeIn>
              <SectionHeading
                align="left"
                eyebrow="Benefits & Eligibility"
                title="Why Apply Through Us"
                className="mb-6"
              />
              <ul className="mb-8 space-y-3">
                {benefits.map((b) => (
                  <li key={b} className="flex gap-3 text-ink dark:text-slate-200">
                    <span className="text-gold">●</span> {b}
                  </li>
                ))}
              </ul>
              <p className="text-sm leading-relaxed text-ink/65 dark:text-slate-300">
                Eligibility depends on age, education, work experience, language
                scores, and job offer requirements. Our consultants assess your
                profile and recommend the best pathway.
              </p>
              <div className="mt-6 rounded-2xl bg-navy p-5 text-white">
                <p className="font-display text-lg font-semibold text-gold">
                  Typical Timeline
                </p>
                <p className="mt-1 text-sm text-white/75">
                  4–16 weeks depending on country, category, and documentation
                  readiness.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <Card className="p-6 md:p-8">
                <h3 className="mb-4 font-display text-2xl font-bold text-navy dark:text-white">
                  Work Permit Application
                </h3>
                <InquiryForm defaultService="Work Permit" />
              </Card>
            </FadeIn>
          </div>
        </Container>
      </section>

      <CTA />
    </>
  );
}
