import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/ui/Container";
import { PAGE_SEO, buildPageMetadata } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = buildPageMetadata(PAGE_SEO.terms);

const sections = [
  {
    title: "Services",
    body: "AS Job Placement & Finance provides consultancy and documentation assistance for visas, passports, work permits, travel bookings, and related services. Final decisions rest with respective government authorities.",
  },
  {
    title: "No Guarantee of Approval",
    body: "While we maintain a high success rate through professional filing, visa or permit approval cannot be guaranteed by any consultancy.",
  },
  {
    title: "Fees",
    body: "Service fees are communicated transparently before engagement. Government fees, embassy charges, and third-party costs are separate unless stated otherwise.",
  },
  {
    title: "Client Responsibilities",
    body: "Clients must provide accurate documents and information. False or incomplete information may lead to rejection or delays for which we are not liable.",
  },
  {
    title: "Website Use",
    body: "Content on this website is for informational purposes. Unauthorized copying or misuse of brand assets is prohibited.",
  },
  {
    title: "Governing Law",
    body: "These terms are governed by the laws of India. Disputes shall be subject to the jurisdiction of courts in Muzaffarnagar, Uttar Pradesh.",
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        title="Terms & Conditions"
        description="Please read these terms carefully before using our services."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms & Conditions" },
        ]}
      />
      <section className="section-padding">
        <Container className="max-w-3xl space-y-8">
          {sections.map((s) => (
            <div key={s.title}>
              <h2 className="font-display text-xl font-bold text-navy dark:text-white">
                {s.title}
              </h2>
              <p className="mt-2 leading-relaxed text-ink/70 dark:text-slate-300">
                {s.body}
              </p>
            </div>
          ))}
        </Container>
      </section>
    </>
  );
}
