import { initPage, pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/sections/LegalPage";

export const generateMetadata = ({
  params,
}: PageProps<"/[locale]/confidentialite">) =>
  pageMetadata(params, "privacy", "/confidentialite");

export default async function PrivacyPage({
  params,
}: PageProps<"/[locale]/confidentialite">) {
  await initPage(params);
  return <LegalPage namespace="privacy" />;
}
