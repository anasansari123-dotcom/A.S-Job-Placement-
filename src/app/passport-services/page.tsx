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
import { BookPlus, FilePen, RefreshCw, Search, Zap } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata(PAGE_SEO.passport);

const services = [
  { icon: BookPlus, title: "New Passport", desc: "Fresh passport applications with form filling and appointment help." },
  { icon: RefreshCw, title: "Renewal", desc: "Hassle-free passport renewal before expiry." },
  { icon: Zap, title: "Tatkal", desc: "Urgent Tatkal passport processing support." },
  { icon: Search, title: "Lost Passport", desc: "Police report guidance and re-issue assistance." },
  { icon: FilePen, title: "Correction", desc: "Name, address, and detail correction support." },
];

const steps = [
  "Free consultation & document checklist",
  "Form filling & online application",
  "Appointment booking assistance",
  "Biometrics / passport seva guidance",
  "Tracking until delivery",
];

export default async function PassportServicesPage() {
  const faqs = await getFaqs();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Passport Services", path: "/passport-services" },
        ])}
      />
      <JsonLd
        data={serviceJsonLd(
          "Passport Services Muzaffarnagar",
          PAGE_SEO.passport.description,
          "/passport-services"
        )}
      />
      <PageHero
        title="Passport Services"
        description="New, renewal, Tatkal, lost & correction — complete passport support under one roof."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Passport Services" },
        ]}
      />

      <section className="section-padding">
        <Container>
          <SectionHeading eyebrow="Services" title="Passport Solutions We Offer" />
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <StaggerItem key={s.title}>
                <Card className="h-full">
                  <s.icon className="mb-4 h-10 w-10 text-gold" />
                  <h3 className="font-display text-xl font-semibold text-navy dark:text-white">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink/65 dark:text-slate-300">
                    {s.desc}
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
                eyebrow="Process"
                title="Application Process & Timeline"
                className="mb-6"
              />
              <ol className="space-y-4">
                {steps.map((step, i) => (
                  <li key={step} className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy font-bold text-gold">
                      {i + 1}
                    </span>
                    <span className="pt-2 text-ink dark:text-slate-200">{step}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-6 text-sm text-ink/60 dark:text-slate-400">
                Documents typically include proof of identity, address proof,
                photos, and previous passport (if any). Timeline varies for
                normal vs Tatkal applications.
              </p>
            </FadeIn>
            <FadeIn delay={0.1}>
              <Card className="p-6 md:p-8">
                <h3 className="mb-4 font-display text-2xl font-bold text-navy dark:text-white">
                  Passport Inquiry
                </h3>
                <InquiryForm defaultService="Passport Services" />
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
