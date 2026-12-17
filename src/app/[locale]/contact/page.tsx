import { MessageCircle } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { clinic } from "@/config/clinic";
import { waLink } from "@/lib/whatsapp";
import { initPage, pageMetadata } from "@/lib/seo";
import { PageHeader, Section } from "@/components/ui/Section";
import { buttonClass } from "@/components/ui/Button";
import { ContactDetails } from "@/components/location/ContactDetails";
import { MapEmbed } from "@/components/location/MapEmbed";
import { BookingButton } from "@/components/booking/BookingButton";

export const generateMetadata = ({ params }: PageProps<"/[locale]/contact">) =>
  pageMetadata(params, "contact", "/contact", clinic.images.interior);

export default async function ContactPage({
  params,
}: PageProps<"/[locale]/contact">) {
  await initPage(params);
  const t = await getTranslations("contact");
  return (
    <>
      <PageHeader title={t("title")} intro={t("intro")} />
      <Section>
        <div className="mb-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={waLink(clinic.contact.whatsapp)}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass("whatsapp")}
          >
            <MessageCircle aria-hidden className="size-5" />
            {t("writeWhatsapp")}
          </a>
          <BookingButton variant="secondary" />
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <ContactDetails />
          <MapEmbed />
        </div>
        <p className="text-muted mt-6">{t("emergency")}</p>
      </Section>
    </>
  );
}
