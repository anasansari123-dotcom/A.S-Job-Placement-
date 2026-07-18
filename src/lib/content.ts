import {
  COUNTRIES,
  FAQS,
  SERVICES,
  SITE,
  TESTIMONIALS,
} from "@/lib/constants";
import { connectDB } from "@/lib/db";
import {
  CountryDoc,
  Faq,
  ServiceDoc,
  Settings,
  Testimonial,
} from "@/models/Content";

export type ServiceItem = {
  slug: string;
  title: string;
  description: string;
  icon: string;
  href: string;
};

export type CountryItem = {
  slug: string;
  name: string;
  code: string;
  description: string;
  image: string;
};

export type TestimonialItem = {
  name: string;
  role: string;
  rating: number;
  comment: string;
  image: string;
};

export type FaqItem = {
  category: string;
  question: string;
  answer: string;
};

export type SiteSettings = {
  name: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  workingHours: string;
  facebook: string;
  instagram: string;
  linkedin: string;
  youtube: string;
  metaTitle: string;
  metaDescription: string;
};

const defaultSettings: SiteSettings = {
  name: SITE.name,
  tagline: SITE.tagline,
  phone: SITE.phone,
  email: SITE.email,
  address: SITE.address.full,
  workingHours: SITE.workingHours,
  facebook: SITE.social.facebook,
  instagram: SITE.social.instagram,
  linkedin: SITE.social.linkedin,
  youtube: SITE.social.youtube,
  metaTitle: `${SITE.name} | Visa, Passport & Work Permit`,
  metaDescription: SITE.description,
};

async function safeConnect() {
  try {
    await connectDB();
    return true;
  } catch (e) {
    console.warn("[content] DB unavailable, using defaults", e);
    return false;
  }
}

export async function getServices(): Promise<ServiceItem[]> {
  if (!(await safeConnect())) {
    return SERVICES.map((s) => ({ ...s }));
  }
  try {
    const items = await ServiceDoc.find({ active: { $ne: false } })
      .sort({ order: 1, createdAt: -1 })
      .lean();
    if (!items.length) return SERVICES.map((s) => ({ ...s }));
    return items.map((s) => ({
      slug: s.slug,
      title: s.title,
      description: s.description,
      icon: s.icon || "Globe2",
      href: s.href || `/services#${s.slug}`,
    }));
  } catch {
    return SERVICES.map((s) => ({ ...s }));
  }
}

export async function getCountries(): Promise<CountryItem[]> {
  if (!(await safeConnect())) {
    return COUNTRIES.map((c) => ({ ...c }));
  }
  try {
    const items = await CountryDoc.find({ active: { $ne: false } })
      .sort({ order: 1, createdAt: -1 })
      .lean();
    if (!items.length) return COUNTRIES.map((c) => ({ ...c }));
    return items.map((c) => ({
      slug: c.slug,
      name: c.name,
      code: c.code,
      description: c.description,
      image: c.image,
    }));
  } catch {
    return COUNTRIES.map((c) => ({ ...c }));
  }
}

export async function getTestimonials(): Promise<TestimonialItem[]> {
  if (!(await safeConnect())) {
    return TESTIMONIALS.map((t) => ({ ...t }));
  }
  try {
    const items = await Testimonial.find({ active: { $ne: false } })
      .sort({ createdAt: -1 })
      .lean();
    if (!items.length) return TESTIMONIALS.map((t) => ({ ...t }));
    return items.map((t) => ({
      name: t.name,
      role: t.role,
      rating: t.rating || 5,
      comment: t.comment,
      image: t.image,
    }));
  } catch {
    return TESTIMONIALS.map((t) => ({ ...t }));
  }
}

export async function getFaqs(): Promise<FaqItem[]> {
  if (!(await safeConnect())) {
    return FAQS.map((f) => ({ ...f }));
  }
  try {
    const items = await Faq.find({ active: { $ne: false } })
      .sort({ order: 1, createdAt: -1 })
      .lean();
    if (!items.length) return FAQS.map((f) => ({ ...f }));
    return items.map((f) => ({
      category: f.category,
      question: f.question,
      answer: f.answer,
    }));
  } catch {
    return FAQS.map((f) => ({ ...f }));
  }
}

export async function getSiteSettings(): Promise<SiteSettings> {
  if (!(await safeConnect())) return defaultSettings;
  try {
    const doc = await Settings.findOne({ key: "site" }).lean<{
      key: string;
      value: Partial<SiteSettings>;
    } | null>();
    if (!doc?.value) return defaultSettings;
    return { ...defaultSettings, ...doc.value };
  } catch {
    return defaultSettings;
  }
}
