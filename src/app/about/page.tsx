import { CTA } from "@/components/home/CTA";
import { TrustBadges } from "@/components/home/TrustBadges";
import { AnimatedCounter } from "@/components/shared/AnimatedCounter";
import { JsonLd } from "@/components/shared/JsonLd";
import { FadeIn, Stagger, StaggerItem } from "@/components/shared/Motion";
import { OfficeGallery } from "@/components/shared/OfficeGallery";
import { PageHero } from "@/components/shared/PageHero";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SITE, STATS, TEAM, VALUES } from "@/lib/constants";
import { PAGE_SEO, breadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = buildPageMetadata(PAGE_SEO.about);

const timeline = [
  { year: "Founded", title: "Journey Begins", desc: "Established to provide trusted visa & placement support in Muzaffarnagar." },
  { year: "Growth", title: "Expanding Services", desc: "Added passport, work permit, and overseas placement solutions." },
  { year: "Today", title: "5000+ Applications", desc: "Trusted by thousands with a 98% success rate across categories." },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ])}
      />
      <PageHero
        title="About AS Job Placement & Finance"
        description="Your trusted partner for visas, passports, work permits, and global career opportunities."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us" },
        ]}
      />

      <section className="section-padding">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <FadeIn direction="left">
              <div className="grid grid-cols-2 gap-3">
                <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-3xl">
                  <Image
                    src="/images/office/entrance.png"
                    alt="AS Job Placement office entrance, Muzaffarnagar"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority
                  />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
                  <Image
                    src="/images/office/interior.png"
                    alt="Inside AS Job Placement consultation office"
                    fill
                    className="object-cover"
                    sizes="25vw"
                  />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
                  <Image
                    src="/images/office/maple-complex.png"
                    alt="Maple Complex, Ansari Road Muzaffarnagar"
                    fill
                    className="object-cover object-center"
                    sizes="25vw"
                  />
                </div>
              </div>
            </FadeIn>
            <FadeIn direction="right">
              <SectionHeading
                align="left"
                eyebrow="Who We Are"
                title="Professional Immigration & Career Support"
                className="mb-4"
              />
              <p className="leading-relaxed text-ink/70 dark:text-slate-300">
                {SITE.name} is a premium travel, visa & immigration consultancy
                based at {SITE.address.full}. We specialize in overseas
                placement, passport services, work permits, and finance support
                — delivering transparent, client-first guidance.
              </p>
              <p className="mt-4 leading-relaxed text-ink/70 dark:text-slate-300">
                Our mission is simple: make global opportunities accessible with
                honesty, expertise, and care.
              </p>
            </FadeIn>
          </div>
        </Container>
      </section>

      <section className="section-padding bg-surface dark:bg-navy-800/40">
        <Container>
          <div className="grid gap-8 md:grid-cols-2">
            <FadeIn>
              <Card className="h-full border-l-4 border-l-gold">
                <h3 className="font-display text-2xl font-bold text-navy dark:text-white">
                  Our Mission
                </h3>
                <p className="mt-3 text-ink/70 dark:text-slate-300">
                  To empower individuals with reliable visa, passport, and
                  placement services that open doors to international careers
                  and travel — with complete transparency.
                </p>
              </Card>
            </FadeIn>
            <FadeIn delay={0.1}>
              <Card className="h-full border-l-4 border-l-navy">
                <h3 className="font-display text-2xl font-bold text-navy dark:text-white">
                  Our Vision
                </h3>
                <p className="mt-3 text-ink/70 dark:text-slate-300">
                  To become North India’s most trusted immigration consultancy —
                  known for integrity, high success rates, and life-changing
                  client outcomes.
                </p>
              </Card>
            </FadeIn>
          </div>
        </Container>
      </section>

      <section className="section-padding">
        <Container>
          <SectionHeading eyebrow="Values" title="What We Stand For" />
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => (
              <StaggerItem key={v.title}>
                <Card className="h-full text-center">
                  <h3 className="font-display text-lg font-semibold text-gold">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink/65 dark:text-slate-300">
                    {v.description}
                  </p>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="section-padding bg-navy text-white">
        <Container>
          <SectionHeading light eyebrow="Achievements" title="Numbers That Speak" />
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-display text-4xl font-bold text-gold">
                  <AnimatedCounter value={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-sm text-white/70">{s.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-padding">
        <Container>
          <SectionHeading eyebrow="Timeline" title="Our Journey" />
          <div className="mx-auto max-w-3xl space-y-6">
            {timeline.map((t, i) => (
              <FadeIn key={t.year} delay={i * 0.08}>
                <div className="flex gap-5 rounded-2xl border border-navy/8 bg-white p-6 shadow-soft dark:border-white/10 dark:bg-navy-800">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gold-gradient text-xs font-bold text-navy">
                    {t.year}
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-navy dark:text-white">
                      {t.title}
                    </h3>
                    <p className="mt-1 text-sm text-ink/65 dark:text-slate-300">
                      {t.desc}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-padding bg-surface dark:bg-navy-800/40">
        <Container>
          <SectionHeading eyebrow="Team" title="Professional Experts" />
          <Stagger className="grid gap-8 md:grid-cols-3">
            {TEAM.map((m) => (
              <StaggerItem key={m.name}>
                <Card className="overflow-hidden p-0 text-center">
                  <div className="relative aspect-square">
                    <Image src={m.image} alt={m.name} fill className="object-cover" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display font-semibold text-navy dark:text-white">
                      {m.name}
                    </h3>
                    <p className="text-sm text-gold">{m.role}</p>
                  </div>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <OfficeGallery />
      <TrustBadges />
      <CTA />
    </>
  );
}
