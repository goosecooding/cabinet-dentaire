import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { clinic } from "@/config/clinic";
import { initPage, pageMetadata } from "@/lib/seo";
import { PageHeader, Section } from "@/components/ui/Section";
import { BeforeAfterGallery } from "@/components/sections/BeforeAfter";
import { CtaBand } from "@/components/sections/CtaBand";

export const generateMetadata = ({
  params,
}: PageProps<"/[locale]/avant-apres">) =>
  pageMetadata(
    params,
    "beforeAfter",
    "/avant-apres",
    clinic.beforeAfter[0].image,
  );

export default async function BeforeAfterPage({
  params,
}: PageProps<"/[locale]/avant-apres">) {
  await initPage(params);
  if (!clinic.features.beforeAfter) notFound();
  const t = await getTranslations("beforeAfter");
  return (
    <>
      <PageHeader title={t("title")} intro={t("intro")} />
      <Section>
        <BeforeAfterGallery />
      </Section>
      <CtaBand />
    </>
  );
}
