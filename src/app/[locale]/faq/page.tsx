import { getTranslations } from "next-intl/server";
import { initPage, pageMetadata } from "@/lib/seo";
import { PageHeader, Section } from "@/components/ui/Section";
import { Faq, visibleFaq, type FaqItem } from "@/components/ui/Faq";
import { CtaBand } from "@/components/sections/CtaBand";

export const generateMetadata = ({ params }: PageProps<"/[locale]/faq">) =>
  pageMetadata(params, "faq", "/faq");

export default async function FaqPage({ params }: PageProps<"/[locale]/faq">) {
  await initPage(params);
  const t = await getTranslations("faq");
  return (
    <>
      <PageHeader title={t("title")} intro={t("intro")} />
      <Section>
        <div className="max-w-3xl">
          <Faq items={visibleFaq(t.raw("items") as FaqItem[])} />
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
