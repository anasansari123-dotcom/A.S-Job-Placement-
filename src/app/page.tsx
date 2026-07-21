import { AboutPreview } from "@/components/home/AboutPreview";
import { BlogPreview } from "@/components/home/BlogPreview";
import { Countries } from "@/components/home/Countries";
import { CTA } from "@/components/home/CTA";
import { FaqSection } from "@/components/home/FaqPreview";
import { Hero } from "@/components/home/Hero";
import { OfficeReel } from "@/components/home/OfficeReel";
import { ProcessTimeline } from "@/components/home/ProcessTimeline";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { Testimonials } from "@/components/home/Testimonials";
import { TrustBadges } from "@/components/home/TrustBadges";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { JsonLd } from "@/components/shared/JsonLd";
import {
  getCountries,
  getFaqs,
  getServices,
  getTestimonials,
} from "@/lib/content";
import { PAGE_SEO, breadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata(PAGE_SEO.home);

export default async function HomePage() {
  const [services, countries, testimonials, faqs] = await Promise.all([
    getServices(),
    getCountries(),
    getTestimonials(),
    getFaqs(),
  ]);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([{ name: "Home", path: "/" }])}
      />
      <Hero />
      <TrustBadges />
      <AboutPreview />
      <OfficeReel />
      <WhyChooseUs />
      <ServicesGrid services={services} limit={6} />
      <Countries countries={countries} />
      <ProcessTimeline />
      <Testimonials testimonials={testimonials} />
      <FaqSection faqs={faqs} limit={5} />
      <BlogPreview />
      <CTA />
    </>
  );
}
