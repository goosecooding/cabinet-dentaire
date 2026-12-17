import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { clinic } from "@/config/clinic";
import { Link } from "@/i18n/navigation";
import { initPage, pageMetadata } from "@/lib/seo";
import { Section } from "@/components/ui/Section";
import { Faq, visibleFaq, type FaqItem } from "@/components/ui/Faq";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { TreatmentsGrid } from "@/components/sections/TreatmentsGrid";
import { WhyUs } from "@/components/sections/WhyUs";
import { TeamPreview } from "@/components/sections/TeamPreview";
import { DiasporaBlock } from "@/components/sections/DiasporaBlock";
import { BeforeAfterGallery } from "@/components/sections/BeforeAfter";
import { Testimonials } from "@/components/sections/Testimonials";
import { CtaBand } from "@/components/sections/CtaBand";
import { Marquee } from "@/components/sections/Marquee";
import { ContactDetails } from "@/components/location/ContactDetails";
import { MapEmbed } from "@/components/location/MapEmbed";

export const generateMetadata = ({ params }: PageProps<"/[locale]">) =>
  pageMetadata(params, "home", "");

const more =
  "group mt-8 inline-flex items-center gap-1.5 font-semibold text-primary";
const arrow = (
  <ArrowRight
    aria-hidden
    className="size-4 transition-transform duration-300 ease-out group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
  />
);

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  await initPage(params);
  const t = await getTranslations("home");
  const faq = await getTranslations("faq");

  return (
    <>
      <Hero />
      <TrustBar />

      <Section
        title={t("treatments.title")}
        subtitle={t("treatments.subtitle")}
        className="overflow-hidden"
      >
        <TreatmentsGrid rail />
        <Link href="/soins" className={more}>
          {t("treatments.seeAll")}
          {arrow}
        </Link>
      </Section>

      <WhyUs />
      <Marquee />
      <TeamPreview />
      <DiasporaBlock />

      {clinic.features.beforeAfter && (
        <Section
          title={t("beforeAfter.title")}
          subtitle={t("beforeAfter.subtitle")}
        >
          <BeforeAfterGallery limit={2} />
          <Link href="/avant-apres" className={more}>
            {t("beforeAfter.cta")}
            {arrow}
          </Link>
        </Section>
      )}

      <Testimonials />

      <Section title={t("faq.title")}>
        <div data-reveal className="max-w-3xl">
          <Faq items={visibleFaq(faq.raw("items") as FaqItem[]).slice(0, 4)} />
        </div>
        <Link href="/faq" className={more}>
          {t("faq.cta")}
          {arrow}
        </Link>
      </Section>

      <Section
        title={t("location.title")}
        subtitle={t("location.subtitle")}
        className="bg-white"
      >
        <div data-stagger className="grid gap-6 lg:grid-cols-2">
          <ContactDetails />
          <MapEmbed />
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
