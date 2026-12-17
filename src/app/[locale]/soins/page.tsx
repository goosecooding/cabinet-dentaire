import { getTranslations } from "next-intl/server";
import { clinic } from "@/config/clinic";
import { initPage, pageMetadata } from "@/lib/seo";
import { PageHeader, Section } from "@/components/ui/Section";
import { TreatmentsGrid } from "@/components/sections/TreatmentsGrid";
import { CtaBand } from "@/components/sections/CtaBand";

export const generateMetadata = ({ params }: PageProps<"/[locale]/soins">) =>
  pageMetadata(params, "treatments", "/soins");

export default async function TreatmentsPage({
  params,
}: PageProps<"/[locale]/soins">) {
  await initPage(params);
  const t = await getTranslations("treatments");
  const c = await getTranslations("common");
  return (
    <>
      <PageHeader title={t("title")} intro={t("intro")} />
      <Section>
        <TreatmentsGrid showPrice />
        {clinic.features.showPrices && (
          <p className="text-muted mt-6 text-sm">{c("priceNote")}</p>
        )}
      </Section>
      <CtaBand />
    </>
  );
}
