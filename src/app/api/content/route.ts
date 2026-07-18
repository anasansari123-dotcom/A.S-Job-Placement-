import {
  getCountries,
  getFaqs,
  getServices,
  getSiteSettings,
  getTestimonials,
} from "@/lib/content";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type") || "all";

  try {
    if (type === "services") {
      return NextResponse.json({ items: await getServices() });
    }
    if (type === "countries") {
      return NextResponse.json({ items: await getCountries() });
    }
    if (type === "testimonials") {
      return NextResponse.json({ items: await getTestimonials() });
    }
    if (type === "faqs") {
      return NextResponse.json({ items: await getFaqs() });
    }
    if (type === "settings") {
      return NextResponse.json({ settings: await getSiteSettings() });
    }

    const [services, countries, testimonials, faqs, settings] =
      await Promise.all([
        getServices(),
        getCountries(),
        getTestimonials(),
        getFaqs(),
        getSiteSettings(),
      ]);

    return NextResponse.json({
      services,
      countries,
      testimonials,
      faqs,
      settings,
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Failed to load content" }, { status: 500 });
  }
}
