import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

export function whatsappLink(message?: string) {
  const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919027898507";
  const text = encodeURIComponent(
    message ||
      "Hello AS Job Placement & Finance, I would like to inquire about your services."
  );
  return `https://wa.me/${phone}?text=${text}`;
}

export function telLink(phone?: string) {
  const number = phone || process.env.NEXT_PUBLIC_PHONE || "+919027898507";
  return `tel:${number.replace(/\s/g, "")}`;
}

export function absoluteUrl(path = "") {
  const base =
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return `${base.replace(/\/$/, "")}${path.startsWith("/") ? path : `/${path}`}`;
}
