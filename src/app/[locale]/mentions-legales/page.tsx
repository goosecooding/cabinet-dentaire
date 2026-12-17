import { initPage, pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/sections/LegalPage";

export const generateMetadata = ({
  params,
}: PageProps<"/[locale]/mentions-legales">) =>
  pageMetadata(params, "legal", "/mentions-legales");

export default async function LegalNoticePage({
  params,
}: PageProps<"/[locale]/mentions-legales">) {
  await initPage(params);
  return <LegalPage namespace="legal" />;
}
