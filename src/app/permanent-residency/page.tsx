import { CTA } from "@/components/home/CTA";
import { FaqSection } from "@/components/home/FaqPreview";
import { InquiryForm } from "@/components/shared/InquiryForm";
import { FadeIn, Stagger, StaggerItem } from "@/components/shared/Motion";
import { PageHero } from "@/components/shared/PageHero";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/shared/JsonLd";
import { getFaqs } from "@/lib/content";
import {
  PAGE_SEO,
  breadcrumbJsonLd,
  buildPageMetadata,
  serviceJsonLd,
} from "@/lib/seo";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata(PAGE_SEO.pr);

const options = [
  { title: "Canada PR", desc: "Express Entry, PNP, and other skilled pathways." },
  { title: "Europe Pathways", desc: "Long-term residency options via work & settlement routes." },
  { title: "Gulf Long-Stay", desc: "Guidance on residency-linked employment programs." },
];

const steps = [
  "Profile evaluation & eligibility score",
  "Document checklist & collection",
  "Application preparation & submission",
  "Medicals & biometrics guidance",
  "Decision & landing support",
];

const docs = [
  "Educational certificates",
  "Work experience letters",
  "Language test results",
  "Passport & identity proofs",
  "Police clearance certificate",
  "Proof of funds",
];

export default async function PermanentResidencyPage() {
  const faqs = await getFaqs();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Permanent Residency", path: "/permanent-residency" },
        ])}
      />
      <JsonLd
        data={serviceJsonLd(
          "PR Consultant Muzaffarnagar",
          PAGE_SEO.pr.description,
          "/permanent-residency"
        )}
      />
      <PageHero
        title="Permanent Residency"
        description="Expert PR counseling — country options, eligibility, documents, and full application support."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Permanent Residency" },
        ]}
      />

      <section className="section-padding">
        <Container>
          <SectionHeading eyebrow="Options" title="Country Options & Benefits" />
          <Stagger className="grid gap-6 md:grid-cols-3">
            {options.map((o) => (
              <StaggerItem key={o.title}>
                <Card className="h-full">
                  <h3 className="font-display text-xl font-semibold text-navy dark:text-white">
                    {o.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink/65 dark:text-slate-300">
                    {o.desc}
                  </p>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
          <FadeIn className="mt-10 rounded-2xl bg-gold-gradient p-6 text-navy md:p-8">
            <p className="font-display text-xl font-bold">Key Benefits</p>
            <p className="mt-2 text-sm md:text-base">
              Live & work freely, access healthcare & education, sponsor family,
              and build a secure future abroad.
            </p>
          </FadeIn>
        </Container>
      </section>

      <section className="section-padding bg-surface dark:bg-navy-800/40">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <FadeIn>
              <SectionHeading
                align="left"
                eyebrow="Process"
                title="Application Steps & Documents"
                className="mb-6"
              />
              <ol className="mb-8 space-y-3">
                {steps.map((s, i) => (
                  <li key={s} className="flex gap-3">
                    <span className="font-bold text-gold">{i + 1}.</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
              <h4 className="font-display font-semibold text-navy dark:text-white">
                Common Documents
              </h4>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {docs.map((d) => (
                  <li
                    key={d}
                    className="rounded-lg bg-white px-3 py-2 text-sm shadow-soft dark:bg-navy-800"
                  >
                    {d}
                  </li>
                ))}
              </ul>
            </FadeIn>
            <FadeIn delay={0.1}>
              <Card className="p-6 md:p-8">
                <h3 className="mb-4 font-display text-2xl font-bold text-navy dark:text-white">
                  PR Assessment Form
                </h3>
                <InquiryForm defaultService="Permanent Residency" />
              </Card>
            </FadeIn>
          </div>
        </Container>
      </section>

      <FaqSection faqs={faqs} limit={3} />
      <CTA />
    </>
  );
}
