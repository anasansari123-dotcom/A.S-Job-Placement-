import { CTA } from "@/components/home/CTA";
import { FaqSection } from "@/components/home/FaqPreview";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";
import { getFaqs } from "@/lib/content";
import { PAGE_SEO, breadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata(PAGE_SEO.faq);

export default async function FaqPage() {
  const faqs = await getFaqs();

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "FAQ", path: "/faq" },
        ])}
      />
      <JsonLd data={faqSchema} />
      <PageHero
        title="Frequently Asked Questions"
        description="Find answers about our services, timelines, fees, and processes."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "FAQ" },
        ]}
      />
      <FaqSection faqs={faqs} showSearch />
      <CTA />
    </>
  );
}
