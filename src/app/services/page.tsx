import { CTA } from "@/components/home/CTA";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";
import { getServices } from "@/lib/content";
import {
  PAGE_SEO,
  breadcrumbJsonLd,
  buildPageMetadata,
  serviceJsonLd,
} from "@/lib/seo";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata(PAGE_SEO.services);

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <JsonLd
        data={serviceJsonLd(
          PAGE_SEO.services.title,
          PAGE_SEO.services.description,
          "/services"
        )}
      />
      <PageHero
        title="Our Services"
        description="End-to-end travel, visa, immigration, and finance solutions designed for your success."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services" },
        ]}
      />
      <ServicesGrid services={services} showAllLink={false} />
      <CTA />
    </>
  );
}
