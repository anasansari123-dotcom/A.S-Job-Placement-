import { SITE } from "@/lib/constants";
import { absoluteUrl } from "@/lib/utils";
import type { Metadata } from "next";

export const LOCAL = {
  city: "Muzaffarnagar",
  state: "Uttar Pradesh",
  stateShort: "UP",
  country: "India",
  area: "Muzaffarnagar, Meerut, Saharanpur, Shamli",
  pincode: "251002",
} as const;

/** High-intent local + service keywords for SERP */
export const SEO_KEYWORDS = [
  // Brand
  "AS Job Placement",
  "AS Job Placement Muzaffarnagar",
  "AS Job Placement & Finance",
  // Core services + location
  "visa consultant Muzaffarnagar",
  "visa agent Muzaffarnagar",
  "immigration consultant Muzaffarnagar",
  "work permit Muzaffarnagar",
  "passport agent Muzaffarnagar",
  "job placement Muzaffarnagar",
  "overseas job consultant Muzaffarnagar",
  "study abroad consultant Muzaffarnagar",
  // Regional
  "visa consultant Uttar Pradesh",
  "visa consultant Meerut",
  "immigration consultant UP",
  // Service intents
  "tourist visa assistance",
  "student visa consultant",
  "Canada work permit India",
  "Germany job seeker visa",
  "Gulf visa Muzaffarnagar",
  "UAE visa consultant",
  "Qatar work visa",
  "Saudi Arabia visa",
  "Umrah visa Muzaffarnagar",
  "GAMCA appointment Muzaffarnagar",
  "Tatkal passport Muzaffarnagar",
  "permanent residency consultant",
  "air ticket booking Muzaffarnagar",
] as const;

export function buildPageMetadata({
  title,
  description,
  path = "",
  keywords = [],
}: {
  title: string;
  description: string;
  path?: string;
  keywords?: readonly string[];
}): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = title.includes(SITE.shortName)
    ? title
    : undefined;

  return {
    title: fullTitle || title,
    description,
    keywords: [...SEO_KEYWORDS, ...keywords],
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url,
      siteName: SITE.name,
      title: `${title} | ${SITE.shortName}`,
      description,
      images: [
        {
          url: absoluteUrl("/images/logo.png"),
          width: 512,
          height: 512,
          alt: `${SITE.name} - Visa & Job Placement Muzaffarnagar`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE.shortName}`,
      description,
      images: [absoluteUrl("/images/logo.png")],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export const PAGE_SEO = {
  home: {
    title: `Visa Consultant & Work Permit in Muzaffarnagar | ${SITE.name}`,
    description: `Trusted visa consultant, passport agent & work permit services in Muzaffarnagar, UP. Canada, Germany, Gulf & Europe overseas jobs. Call ${SITE.phone}.`,
    path: "",
    keywords: [
      "best visa consultant Muzaffarnagar",
      "overseas placement Muzaffarnagar",
    ],
  },
  about: {
    title: `About Us — Immigration & Job Placement Muzaffarnagar`,
    description: `Know ${SITE.name}, Muzaffarnagar's trusted travel, visa & immigration consultancy for work permits, passports and overseas careers.`,
    path: "/about",
  },
  services: {
    title: `Visa, Passport & Overseas Job Services in Muzaffarnagar`,
    description: `Complete visa assistance, passport, work permit, air tickets, Umrah visa & GAMCA services in Muzaffarnagar, Uttar Pradesh.`,
    path: "/services",
  },
  visa: {
    title: `Visa Assistance Muzaffarnagar — Tourist, Student & Work Visa`,
    description: `Expert visa consultant in Muzaffarnagar for tourist, student, business, employment & family visas. Transparent fees & high success rate.`,
    path: "/visa-assistance",
    keywords: ["visa agent Muzaffarnagar", "Schengen visa Muzaffarnagar"],
  },
  passport: {
    title: `Passport Services Muzaffarnagar — New, Renewal & Tatkal`,
    description: `Passport agent in Muzaffarnagar for new passport, renewal, Tatkal, lost passport & corrections. Fast documentation support.`,
    path: "/passport-services",
    keywords: ["passport seva Muzaffarnagar", "Tatkal passport Muzaffarnagar"],
  },
  workPermit: {
    title: `Work Permit Consultant Muzaffarnagar — Canada, Germany, Gulf`,
    description: `Work permit & overseas job consultant in Muzaffarnagar for Canada, Germany, Poland, Romania, Saudi Arabia, UAE & Qatar.`,
    path: "/work-permit",
    keywords: [
      "Canada work permit Muzaffarnagar",
      "Germany work visa Muzaffarnagar",
      "Gulf job visa Muzaffarnagar",
    ],
  },
  pr: {
    title: `Permanent Residency (PR) Consultant Muzaffarnagar`,
    description: `Canada PR & permanent residency guidance in Muzaffarnagar. Eligibility check, documents & application support.`,
    path: "/permanent-residency",
    keywords: ["Canada PR Muzaffarnagar", "PR consultant UP"],
  },
  contact: {
    title: `Contact Visa Consultant Muzaffarnagar | ${SITE.phone}`,
    description: `Visit ${SITE.name} at Mapple Complex, Ansari Road, Muzaffarnagar ${LOCAL.pincode}. Call ${SITE.phone} or WhatsApp for free consultation.`,
    path: "/contact",
    keywords: [
      "AS Job Placement address",
      "visa office Ansari Road Muzaffarnagar",
    ],
  },
  faq: {
    title: `Visa & Work Permit FAQ — Muzaffarnagar Consultancy`,
    description: `FAQs on visa processing, passport, work permits, fees & timelines from AS Job Placement Muzaffarnagar.`,
    path: "/faq",
  },
  privacy: {
    title: "Privacy Policy",
    description: `Privacy policy of ${SITE.name}, Muzaffarnagar — how we protect your personal information.`,
    path: "/privacy-policy",
  },
  terms: {
    title: "Terms & Conditions",
    description: `Terms of service for visa, passport and placement consultancy by ${SITE.name}, Muzaffarnagar.`,
    path: "/terms",
  },
} as const;

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["TravelAgency", "ProfessionalService", "LocalBusiness"],
        "@id": absoluteUrl("/#organization"),
        name: SITE.name,
        alternateName: ["AS Job Placement", "AS Job Placement Muzaffarnagar"],
        description: `Visa consultant, passport agent, work permit & overseas job placement services in ${LOCAL.city}, ${LOCAL.state}.`,
        url: absoluteUrl(),
        telephone: SITE.phone,
        email: SITE.email,
        image: absoluteUrl("/images/logo.png"),
        logo: absoluteUrl("/images/logo.png"),
        priceRange: "$$",
        currenciesAccepted: "INR",
        paymentAccepted: "Cash, UPI, Bank Transfer",
        address: {
          "@type": "PostalAddress",
          streetAddress: `${SITE.address.line1}, ${SITE.address.line2}`,
          addressLocality: LOCAL.city,
          addressRegion: LOCAL.state,
          postalCode: LOCAL.pincode,
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 29.4727,
          longitude: 77.7085,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "10:00",
            closes: "19:00",
          },
        ],
        areaServed: [
          { "@type": "City", name: "Muzaffarnagar" },
          { "@type": "City", name: "Meerut" },
          { "@type": "City", name: "Saharanpur" },
          { "@type": "State", name: "Uttar Pradesh" },
          { "@type": "Country", name: "India" },
        ],
        knowsAbout: [
          "Visa Assistance",
          "Work Permit",
          "Passport Services",
          "Overseas Job Placement",
          "Student Visa",
          "Permanent Residency",
          "Umrah Visa",
          "GAMCA Appointment",
        ],
        sameAs: Object.values(SITE.social).filter(Boolean),
        contactPoint: {
          "@type": "ContactPoint",
          telephone: SITE.phone,
          contactType: "customer service",
          areaServed: "IN",
          availableLanguage: ["English", "Hindi"],
        },
      },
      {
        "@type": "WebSite",
        "@id": absoluteUrl("/#website"),
        url: absoluteUrl(),
        name: SITE.name,
        publisher: { "@id": absoluteUrl("/#organization") },
        inLanguage: "en-IN",
        potentialAction: {
          "@type": "SearchAction",
          target: `${absoluteUrl("/faq")}?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}

export function serviceJsonLd(
  name: string,
  description: string,
  path: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: absoluteUrl(path),
    provider: {
      "@type": "LocalBusiness",
      name: SITE.name,
      address: {
        "@type": "PostalAddress",
        addressLocality: LOCAL.city,
        addressRegion: LOCAL.state,
        postalCode: LOCAL.pincode,
        addressCountry: "IN",
      },
      telephone: SITE.phone,
    },
    areaServed: {
      "@type": "City",
      name: LOCAL.city,
    },
  };
}

export function breadcrumbJsonLd(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
