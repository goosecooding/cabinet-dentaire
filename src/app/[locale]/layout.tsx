import type { CSSProperties } from "react";
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { IBM_Plex_Sans_Arabic, Inter, Manrope } from "next/font/google";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { clinic } from "@/config/clinic";
import { routing, type Locale } from "@/i18n/routing";
import { clinicJsonLd } from "@/lib/seo";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { JsonLd } from "@/components/ui/JsonLd";
import { Preloader } from "@/components/layout/Preloader";
import { Motion } from "@/components/motion/Motion";
import "../globals.css";

/** Runs before first paint: data-anim lets CSS pre-hide what GSAP will reveal (only when JS runs). */
const motionScript = `document.documentElement.setAttribute("data-anim","")`;

// shortcut: only Manrope is preloaded; flip the preload flags if a clinic switches theme.font to "inter".
const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-latin",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-latin",
  display: "swap",
  preload: false,
});
const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "700"], // 2 weights keeps Arabic pages light (600 renders as 700)
  variable: "--font-arabic",
  display: "swap",
  preload: false,
});
const latin = clinic.theme.font === "inter" ? inter : manrope;

/** Only these namespaces are shipped to the browser (client components). */
const clientNamespaces = [
  "common",
  "nav",
  "booking",
  "location",
  "beforeAfter",
] as const;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: clinic.theme.primary,
  viewportFit: "cover",
};

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.home" });
  const name = clinic.name[locale as Locale];
  return {
    metadataBase: new URL(clinic.siteUrl),
    title: { default: `${name} · ${t("title")}`, template: `%s · ${name}` },
    description: t("description"),
    applicationName: name,
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const messages = await getMessages();
  const t = await getTranslations("common");
  const clientMessages = Object.fromEntries(
    clientNamespaces.map((ns) => [ns, messages[ns]]),
  );
  const brand = {
    "--brand-primary": clinic.theme.primary,
    "--brand-accent": clinic.theme.accent,
  } as CSSProperties;

  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      className={`${latin.variable} ${arabic.variable}`}
      style={brand}
      suppressHydrationWarning // the head script adds data-anim before hydration
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
      </head>
      <body className="bg-bg text-ink text-[17px] antialiased">
        <Preloader />
        {/* scroll progress + desktop cursor, both driven by Motion.tsx */}
        <div
          aria-hidden
          data-progress
          className="bg-accent fixed inset-x-0 top-0 z-50 h-[3px] origin-left scale-x-0 rtl:origin-right"
        />
        <div aria-hidden data-cursor className="cursor" />
        <NextIntlClientProvider messages={clientMessages}>
          <a
            href="#main"
            className="bg-primary sr-only z-50 rounded-full px-4 py-2 text-white focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
          >
            {t("skipToContent")}
          </a>
          <Header />
          {/* ScrollSmoother wrapper (desktop); fixed elements stay outside it */}
          <div id="smooth-wrapper">
            <div
              id="smooth-content"
              className="flex min-h-dvh flex-col pt-16 max-md:pb-[calc(4.25rem+env(safe-area-inset-bottom))]"
            >
              <main id="main" className="flex-1">
                {children}
              </main>
              <Footer />
            </div>
          </div>
          <MobileActionBar />
          <Motion />
        </NextIntlClientProvider>
        <JsonLd data={clinicJsonLd(locale)} />
      </body>
    </html>
  );
}
