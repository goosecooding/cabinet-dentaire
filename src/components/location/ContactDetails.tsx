import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { clinic } from "@/config/clinic";
import type { Locale } from "@/i18n/routing";
import { telHref } from "@/lib/booking";
import { HoursList } from "./HoursList";
import { OpenStatus } from "./OpenStatus";

/** Address, phone, e-mail and opening hours with the live open/closed badge. */
export function ContactDetails() {
  const t = useTranslations("location");
  const locale = useLocale() as Locale;
  const { contact } = clinic;
  const row = "flex gap-3";
  const icon = "mt-0.5 size-5 shrink-0 text-primary";
  return (
    <div className="shadow-soft space-y-6 rounded-2xl bg-white p-6 sm:p-8">
      <div className={row}>
        <MapPin aria-hidden className={icon} />
        <div>
          <h3 className="text-ink font-semibold">{t("address")}</h3>
          <address className="text-muted not-italic">
            {contact.address.street[locale]}
            <br />
            {contact.address.city[locale]}
          </address>
          <a
            href={contact.mapLinkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary mt-1 inline-block font-semibold underline underline-offset-4"
          >
            {t("directions")}
          </a>
        </div>
      </div>
      <div className={row}>
        <Phone aria-hidden className={icon} />
        <div>
          <h3 className="text-ink font-semibold">{t("phone")}</h3>
          <a href={telHref} dir="ltr" className="text-muted hover:text-primary">
            {contact.phoneDisplay}
          </a>
        </div>
      </div>
      <div className={row}>
        <Mail aria-hidden className={icon} />
        <div>
          <h3 className="text-ink font-semibold">{t("email")}</h3>
          <a
            href={`mailto:${contact.email}`}
            className="text-muted hover:text-primary break-all"
          >
            {contact.email}
          </a>
        </div>
      </div>
      <div className={row}>
        <Clock aria-hidden className={icon} />
        <div className="flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-ink font-semibold">{t("hours")}</h3>
            <OpenStatus />
          </div>
          <HoursList className="text-muted mt-2" />
        </div>
      </div>
    </div>
  );
}
