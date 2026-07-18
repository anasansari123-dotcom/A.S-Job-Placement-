import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/ui/Container";
import { SITE } from "@/lib/constants";
import { PAGE_SEO, buildPageMetadata } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = buildPageMetadata(PAGE_SEO.privacy);

const sections = [
  {
    title: "Information We Collect",
    body: "We collect personal information you provide through inquiry forms, contact forms, and consultations — including name, email, phone number, and service preferences.",
  },
  {
    title: "How We Use Information",
    body: "Your information is used to respond to inquiries, provide consultancy services, send relevant updates (with consent), and improve our website experience.",
  },
  {
    title: "Data Protection",
    body: "We implement reasonable administrative and technical safeguards to protect your personal data against unauthorized access, alteration, or disclosure.",
  },
  {
    title: "Cookies",
    body: "Our website may use cookies to enhance user experience and analyze traffic. You can control cookies through your browser settings.",
  },
  {
    title: "Third Parties",
    body: "We do not sell your personal information. Data may be shared with service partners only as required to process your application, with your knowledge.",
  },
  {
    title: "Contact",
    body: `For privacy-related requests, email ${SITE.email} or call ${SITE.phone}.`,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        title="Privacy Policy"
        description="How we collect, use, and protect your personal information."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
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
