import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["fr", "ar"],
  defaultLocale: "fr",
  localeDetection: false, // "/" always goes to /fr, as specified
  alternateLinks: false, // hreflang is emitted in <head> by lib/seo.ts
});

export type Locale = (typeof routing.locales)[number];
