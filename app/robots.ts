import type { MetadataRoute } from "next";
import { getLocaleDomain, routing } from "@/i18n/routing";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      {
        // Crawlers that take a lot and bring no visitors. Google and Bing are not on the list.
        userAgent: [
          "Bytespider",
          "AhrefsBot",
          "SemrushBot",
          "MJ12bot",
          "DotBot",
          "BLEXBot",
          "PetalBot",
          "DataForSeoBot",
        ],
        disallow: "/",
      },
    ],
    sitemap: routing.locales.map((locale) => `${getLocaleDomain(locale)}/sitemap.xml`),
  };
}
