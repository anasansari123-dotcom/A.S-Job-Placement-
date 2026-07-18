import { PAGE_SEO, buildPageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = buildPageMetadata(PAGE_SEO.contact);

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children;
}
