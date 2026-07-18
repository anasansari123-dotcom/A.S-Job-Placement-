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
import {
  Briefcase,
  Building2,
  GraduationCap,
  Heart,
  Palmtree,
} from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata(PAGE_SEO.visa);

const visaTypes = [
  { id: "tourist", icon: Palmtree, title: "Tourist Visa", desc: "Leisure travel visas for popular global destinations." },
  { id: "business", icon: Building2, title: "Business Visa", desc: "Meetings, conferences, and trade travel support." },
  { id: "student", icon: GraduationCap, title: "Student Visa", desc: "Study abroad counseling and student visa filing." },
  { id: "employment", icon: Briefcase, title: "Employment Visa", desc: "Work visas and overseas job placement guidance." },
  { id: "family", icon: Heart, title: "Family Visa", desc: "Dependent and family reunion visa assistance." },
];

const requirements = [
  "Valid passport with sufficient validity",
  "Completed visa application form",
  "Passport-size photographs as per specs",
  "Proof of funds / bank statements",
  "Travel itinerary and accommodation proof",
  "Cover letter / invitation letter (as applicable)",
];

export default async function VisaAssistancePage() {
  const faqs = await getFaqs();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Visa Assistance", path: "/visa-assistance" },
        ])}
      />
      <JsonLd
        data={serviceJsonLd(
          "Visa Assistance Muzaffarnagar",
          PAGE_SEO.visa.description,
          "/visa-assistance"
        )}
      />
      <PageHero
        title="Visa Assistance"
        description="End-to-end visa support — eligibility check, documents, filing, and follow-up."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Visa Assistance" },
        ]}
      />

      <section className="section-padding">
        <Container>
          <SectionHeading
            eyebrow="Visa Categories"
            title="Choose The Right Visa Path"
          />
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visaTypes.map((v) => (
              <StaggerItem key={v.id}>
                <Card id={v.id} className="h-full scroll-mt-28">
                  <v.icon className="mb-4 h-10 w-10 text-gold" />
                  <h3 className="font-display text-xl font-semibold text-navy dark:text-white">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink/65 dark:text-slate-300">
                    {v.desc}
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
                eyebrow="Requirements"
                title="Required Documents"
                className="mb-6"
              />
              <ul className="space-y-3">
                {requirements.map((r) => (
                  <li
                    key={r}
                    className="flex gap-3 rounded-xl bg-white px-4 py-3 text-sm shadow-soft dark:bg-navy-800"
                  >
                    <span className="text-gold">✓</span> {r}
                  </li>
                ))}
              </ul>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {[
                  { t: "Eligibility", d: "Profile assessment" },
                  { t: "Timeline", d: "Country-specific" },
                  { t: "Processing", d: "Tracked end-to-end" },
                ].map((x) => (
                  <div
                    key={x.t}
                    className="rounded-xl border border-navy/8 bg-white p-4 dark:border-white/10 dark:bg-navy-800"
                  >
                    <p className="font-semibold text-navy dark:text-white">{x.t}</p>
                    <p className="text-xs text-ink/60 dark:text-slate-400">{x.d}</p>
                  </div>
                ))}
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <Card glass className="p-6 md:p-8">
                <h3 className="mb-4 font-display text-2xl font-bold text-navy dark:text-white">
                  Visa Inquiry
                </h3>
                <InquiryForm defaultService="Visa Assistance" />
              </Card>
            </FadeIn>
          </div>
        </Container>
      </section>

      <FaqSection faqs={faqs} limit={4} />
      <CTA />
    </>
  );
}
