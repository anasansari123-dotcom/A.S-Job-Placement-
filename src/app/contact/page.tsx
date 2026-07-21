"use client";

import { InquiryForm } from "@/components/shared/InquiryForm";
import { FadeIn } from "@/components/shared/Motion";
import { PageHero } from "@/components/shared/PageHero";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Input, Textarea } from "@/components/ui/Input";
import { SITE } from "@/lib/constants";
import { OFFICE_IMAGES } from "@/lib/office";
import { contactSchema, type ContactFormValues } from "@/lib/validations";
import { telLink, whatsappLink } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Clock,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Youtube,
} from "lucide-react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export default function ContactPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed");
      toast.success("Message sent successfully!");
      reset();
    } catch {
      toast.error("Could not send message. Please try WhatsApp.");
    }
  };

  return (
    <>
      <PageHero
        title="Contact Us"
        description="Visit our Muzaffarnagar office or reach us by phone, email, or WhatsApp."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact" },
        ]}
      />

      <section className="section-padding">
        <Container>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: MapPin,
                title: "Office Address",
                body: SITE.address.full,
              },
              {
                icon: Phone,
                title: "Phone",
                body: SITE.phone,
                href: telLink(),
              },
              {
                icon: Mail,
                title: "Email",
                body: SITE.email,
                href: `mailto:${SITE.email}`,
              },
              {
                icon: Clock,
                title: "Working Hours",
                body: SITE.workingHours,
              },
            ].map((item) => (
              <FadeIn key={item.title}>
                <Card className="h-full">
                  <item.icon className="mb-3 h-8 w-8 text-gold" />
                  <h3 className="font-display font-semibold text-navy dark:text-white">
                    {item.title}
                  </h3>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="mt-2 block text-sm text-ink/70 hover:text-gold dark:text-slate-300"
                    >
                      {item.body}
                    </a>
                  ) : (
                    <p className="mt-2 text-sm text-ink/70 dark:text-slate-300">
                      {item.body}
                    </p>
                  )}
                </Card>
              </FadeIn>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button href={whatsappLink()} variant="gold">
              <MessageCircle className="h-4 w-4" /> WhatsApp Us
            </Button>
            {[
              { icon: Facebook, href: SITE.social.facebook, label: "Facebook" },
              { icon: Instagram, href: SITE.social.instagram, label: "Instagram" },
              { icon: Linkedin, href: SITE.social.linkedin, label: "LinkedIn" },
              { icon: Youtube, href: SITE.social.youtube, label: "YouTube" },
            ]
              .filter(({ href }) => Boolean(href))
              .map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-navy/10 text-navy transition hover:border-gold hover:text-gold dark:text-white"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-padding bg-surface dark:bg-navy-800/40">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2">
            <FadeIn>
              <Card className="p-6 md:p-8">
                <h2 className="mb-6 font-display text-2xl font-bold text-navy dark:text-white">
                  Send a Message
                </h2>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Input
                      label="Name"
                      error={errors.name?.message}
                      {...register("name")}
                    />
                    <Input
                      label="Phone"
                      error={errors.phone?.message}
                      {...register("phone")}
                    />
                  </div>
                  <Input
                    label="Email"
                    type="email"
                    error={errors.email?.message}
                    {...register("email")}
                  />
                  <Input
                    label="Subject"
                    error={errors.subject?.message}
                    {...register("subject")}
                  />
                  <Textarea
                    label="Message"
                    error={errors.message?.message}
                    {...register("message")}
                  />
                  <Button type="submit" variant="primary" loading={isSubmitting}>
                    Send Message
                  </Button>
                </form>
              </Card>
            </FadeIn>
            <FadeIn delay={0.1}>
              <Card className="p-6 md:p-8">
                <h2 className="mb-6 font-display text-2xl font-bold text-navy dark:text-white">
                  Service Inquiry
                </h2>
                <InquiryForm />
              </Card>
            </FadeIn>
          </div>

          <FadeIn className="mt-10">
            <h2 className="mb-4 font-display text-2xl font-bold text-navy dark:text-white">
              Find Our Office
            </h2>
            <p className="mb-6 max-w-2xl text-sm text-ink/70 dark:text-slate-300">
              Shop N-11, First Floor, Maple Complex, Ansari Road, Muzaffarnagar
              — look for the AS Job Placement & Finance board.
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              {[OFFICE_IMAGES[3], OFFICE_IMAGES[0], OFFICE_IMAGES[1]].map(
                (img) => (
                  <div
                    key={img.src}
                    className="relative aspect-[4/3] overflow-hidden rounded-2xl"
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, 33vw"
                    />
                  </div>
                ),
              )}
            </div>
          </FadeIn>

          <FadeIn className="mt-6 overflow-hidden rounded-3xl border border-navy/10 shadow-soft">
            <iframe
              title="AS Job Placement Office Map"
              src={SITE.mapEmbed}
              className="h-80 w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </FadeIn>
        </Container>
      </section>
    </>
  );
}
