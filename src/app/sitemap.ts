import type { MetadataRoute } from "next";
import { clinic } from "@/config/clinic";
import { routing } from "@/i18n/routing";
import { navLinks, legalLinks } from "@/lib/nav";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    ...navLinks.map((l) => l.href),
    ...clinic.treatments.map((t) => `/soins/${t.slug}`),
    "/rendez-vous",
    ...legalLinks.map((l) => l.href),
  ];
  return paths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: `${clinic.siteUrl}/${locale}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : path.startsWith("/soins/") ? 0.8 : 0.6,
      alternates: {
        languages: Object.fromEntries(
          routing.locales.map((l) => [l, `${clinic.siteUrl}/${l}${path}`]),
        ),
      },
    })),
  );
}
