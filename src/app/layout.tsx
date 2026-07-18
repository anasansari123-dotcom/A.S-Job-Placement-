import { Footer } from "@/components/layout/Footer";
import {
  ConsultationPopup,
  CookieConsent,
  FloatingWidgets,
  ScrollProgress,
} from "@/components/layout/FloatingWidgets";
import { Navbar } from "@/components/layout/Navbar";
import { Providers } from "@/components/providers/Providers";
import { JsonLd } from "@/components/shared/JsonLd";
import { SITE } from "@/lib/constants";
import { LOCAL, SEO_KEYWORDS, organizationJsonLd } from "@/lib/seo";
import { absoluteUrl } from "@/lib/utils";
import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0B1F4D",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(absoluteUrl()),
  title: {
    default: `Visa Consultant & Work Permit in Muzaffarnagar | ${SITE.name}`,
    template: `%s | ${SITE.shortName}`,
  },
  description: `Trusted visa consultant, passport agent & work permit services in Muzaffarnagar, UP. Canada, Germany, Gulf & Europe overseas jobs. Call ${SITE.phone}.`,
  keywords: [...SEO_KEYWORDS],
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  publisher: SITE.name,
  category: "Travel & Immigration",
  applicationName: SITE.shortName,
  referrer: "origin-when-cross-origin",
  formatDetection: { telephone: true, email: true, address: true },
  icons: {
    icon: [{ url: "/images/logo.png", type: "image/png" }],
    apple: [{ url: "/images/logo.png", type: "image/png" }],
    shortcut: "/images/logo.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: absoluteUrl(),
    siteName: SITE.name,
    title: `Visa Consultant Muzaffarnagar | ${SITE.name}`,
    description: `Visa, passport, work permit & overseas job placement in ${LOCAL.city}, ${LOCAL.state}. Free consultation: ${SITE.phone}`,
    images: [
      {
        url: "/images/logo.png",
        width: 512,
        height: 512,
        alt: `${SITE.name} Muzaffarnagar`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Visa Consultant Muzaffarnagar | ${SITE.name}`,
    description: `Work permit, passport & visa services in Muzaffarnagar. Call ${SITE.phone}`,
    images: ["/images/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: absoluteUrl(),
    languages: { "en-IN": absoluteUrl(), "hi-IN": absoluteUrl() },
  },
  other: {
    "geo.region": "IN-UP",
    "geo.placename": LOCAL.city,
    "geo.position": "29.4727;77.7085",
    ICBM: "29.4727, 77.7085",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" suppressHydrationWarning className="overflow-x-hidden">
      <body
        className={`${inter.variable} ${poppins.variable} w-full max-w-full overflow-x-hidden font-sans`}
      >
        <JsonLd data={organizationJsonLd()} />
        <Providers>
          <ScrollProgress />
          <Navbar />
          <main className="w-full max-w-full min-h-screen overflow-x-hidden pb-[4.5rem] md:pb-0">
            {children}
          </main>
          <Footer />
          <FloatingWidgets />
          <CookieConsent />
          <ConsultationPopup />
        </Providers>
      </body>
    </html>
  );
}
