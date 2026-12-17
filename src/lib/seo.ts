import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { clinic } from "@/config/clinic";
import { routing, type Locale } from "@/i18n/routing";

/** Reads the locale from route params and enables static rendering for next-intl. */
export async function initPage(params: Promise<{ locale: string }>) {
  const { locale } = await params;
  setRequestLocale(locale);
  return locale as Locale;
}

export const ogImage = (src: string) =>
  `${src}?w=1200&h=630&fit=crop&q=70&fm=jpg`;

/** Title, description, canonical, hreflang and Open Graph for one page. */
export function buildMetadata(
  locale: Locale,
  path: string,
  title: string,
  description: string,
  image = clinic.images.hero,
): Metadata {
  const languages = Object.fromEntries(
    routing.locales.map((l) => [l, `/${l}${path}`]),
  );
  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: {
        ...languages,
        "x-default": `/${routing.defaultLocale}${path}`,
      },
    },
    openGraph: {
      title,
      description,
      url: `/${locale}${path}`,
      siteName: clinic.name[locale],
      locale: locale === "ar" ? "ar_DZ" : "fr_DZ",
      type: "website",
      images: [{ url: ogImage(image), width: 1200, height: 630 }],
    },
  };
}

/** Metadata for a page whose copy lives in messages → meta.<key>. */
export async function pageMetadata(
  params: Promise<{ locale: string }>,
  key: string,
  path: string,
  image?: string,
) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: `meta.${key}` });
  return buildMetadata(
    locale as Locale,
    path,
    t("title"),
    t("description"),
    image,
  );
}

const dayNames = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export function clinicJsonLd(locale: Locale) {
  const { contact } = clinic;
  return {
    "@context": "https://schema.org",
    "@type": clinic.specialty === "dental" ? "Dentist" : "MedicalClinic",
    "@id": `${clinic.siteUrl}/#clinic`,
    name: clinic.name[locale],
    url: `${clinic.siteUrl}/${locale}`,
    image: ogImage(clinic.images.hero),
    telephone: contact.phone,
    email: contact.email,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: contact.address.street[locale],
      addressLocality: contact.address.city[locale],
      postalCode: contact.address.postalCode,
      addressCountry: contact.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: contact.geo.lat,
      longitude: contact.geo.lng,
    },
    openingHoursSpecification: clinic.hours.map((r) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: r.days.map((d) => `https://schema.org/${dayNames[d]}`),
      opens: r.open,
      closes: r.close,
    })),
  };
}

export const faqJsonLd = (items: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((i) => ({
    "@type": "Question",
    name: i.q,
    acceptedAnswer: { "@type": "Answer", text: i.a },
  })),
});

/** Formats a DZD amount with Latin digits in both languages ("120 000"). */
export const formatPrice = (locale: Locale, n: number) =>
  new Intl.NumberFormat(locale === "ar" ? "ar-DZ-u-nu-latn" : "fr-DZ").format(
    n,
  );
