"use client";

import { SERVICES, SITE } from "@/lib/constants";
import { newsletterSchema, type NewsletterFormValues } from "@/lib/validations";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Visa Assistance", href: "/visa-assistance" },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/faq" },
];

type FooterService = { slug: string; title: string; href: string };
type FooterSettings = {
  name: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  facebook: string;
  instagram: string;
  linkedin: string;
  youtube: string;
};

export function Footer() {
  const pathname = usePathname();
  const [services, setServices] = useState<FooterService[]>(
    SERVICES.slice(0, 7).map((s) => ({
      slug: s.slug,
      title: s.title,
      href: s.href,
    }))
  );
  const [settings, setSettings] = useState<FooterSettings>({
    name: SITE.name,
    tagline: SITE.tagline,
    phone: SITE.phone,
    email: SITE.email,
    address: SITE.address.full,
    facebook: SITE.social.facebook,
    instagram: SITE.social.instagram,
    linkedin: SITE.social.linkedin,
    youtube: SITE.social.youtube,
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterFormValues>({
    resolver: zodResolver(newsletterSchema),
  });

  useEffect(() => {
    if (pathname.startsWith("/admin")) return;
    fetch("/api/content")
      .then((r) => r.json())
      .then((data) => {
        if (data.services?.length) {
          setServices(
            data.services.slice(0, 7).map((s: FooterService) => ({
              slug: s.slug,
              title: s.title,
              href: s.href || `/services#${s.slug}`,
            }))
          );
        }
        if (data.settings) {
          setSettings((prev) => ({ ...prev, ...data.settings }));
        }
      })
      .catch(() => {});
  }, [pathname]);

  if (pathname.startsWith("/admin")) return null;

  const onSubmit = async (data: NewsletterFormValues) => {
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed");
      toast.success("Subscribed successfully!");
      reset();
    } catch {
      toast.error("Could not subscribe. Please try again.");
    }
  };

  return (
    <footer className="border-t border-gold/30 bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="mb-4 inline-flex items-center gap-3">
              <Image
                src="/images/logo.png"
                alt={SITE.name}
                width={64}
                height={64}
                className="h-16 w-16 rounded-full object-cover ring-2 ring-gold/50"
              />
              <div>
                <p className="font-display text-lg font-bold">AS JOB PLACEMENT</p>
                <p className="text-sm text-gold">& FINANCE</p>
              </div>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              {settings.tagline}. Trusted visa, passport, work permit & finance
              support from Muzaffarnagar.
            </p>
            <div className="mt-5 flex gap-3">
              {[
                { icon: Facebook, href: settings.facebook, label: "Facebook" },
                { icon: Instagram, href: settings.instagram, label: "Instagram" },
                { icon: Linkedin, href: settings.linkedin, label: "LinkedIn" },
                { icon: Youtube, href: settings.youtube, label: "YouTube" },
              ]
                .filter(({ href }) => Boolean(href))
                .map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition hover:border-gold hover:bg-gold hover:text-navy"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-display text-lg font-semibold text-gold">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-sm text-white/70 transition hover:text-gold"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-sm text-white/70 transition hover:text-gold"
                >
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-display text-lg font-semibold text-gold">
              Services
            </h3>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={s.href}
                    className="text-sm text-white/70 transition hover:text-gold"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-display text-lg font-semibold text-gold">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{settings.address}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                <a
                  href={`tel:${settings.phone.replace(/\s/g, "")}`}
                  className="hover:text-gold"
                >
                  {settings.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="h-4 w-4 shrink-0 text-gold" />
                <a href={`mailto:${settings.email}`} className="hover:text-gold">
                  {settings.email}
                </a>
              </li>
            </ul>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-2">
              <p className="text-sm font-medium text-white">Newsletter</p>
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Your email"
                  className="border-white/20 bg-white/5 text-white placeholder:text-white/40"
                  error={errors.email?.message}
                  {...register("email")}
                />
                <Button type="submit" variant="gold" size="sm" loading={isSubmitting}>
                  Join
                </Button>
              </div>
            </form>
          </div>
        </div>

        <div className="mt-12 overflow-hidden rounded-2xl border border-white/10">
          <iframe
            title="Office location"
            src={SITE.mapEmbed}
            className="h-48 w-full grayscale-[30%] contrast-125"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-center text-sm text-white/50 sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} {settings.name}. All rights reserved.
          </p>
          <p className="text-gold/80">{settings.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
