import { useLocale, useTranslations } from "next-intl";
import { clinic } from "@/config/clinic";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { telHref } from "@/lib/booking";
import { legalLinks, navLinks } from "@/lib/nav";
import { container } from "@/components/ui/Section";
import { HoursList } from "@/components/location/HoursList";
import { Logo } from "./Logo";
import { DemoNotice } from "./DemoNotice";

export function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");
  const loc = useTranslations("location");
  const locale = useLocale() as Locale;
  const { contact } = clinic;
  const heading =
    "mb-3 text-sm font-semibold tracking-wide text-accent uppercase";
  const link = "text-white/80 hover:text-white";

  return (
    <footer className="on-dark bg-primary-dark overflow-hidden text-white">
      <div
        className={`${container} grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4`}
      >
        <div className="space-y-4">
          <Logo light />
          <p className="text-white/80">{t("tagline")}</p>
          <address className="text-white/80 not-italic">
            {contact.address.street[locale]}
            <br />
            {contact.address.city[locale]}
            <br />
            <a href={telHref} dir="ltr" className={link}>
              {contact.phoneDisplay}
            </a>
            <br />
            <a href={`mailto:${contact.email}`} className={`${link} break-all`}>
              {contact.email}
            </a>
          </address>
        </div>

        <div>
          <h2 className={heading}>{loc("hours")}</h2>
          <HoursList className="text-white/80" />
        </div>

        <nav aria-labelledby="footer-links">
          <h2 id="footer-links" className={heading}>
            {t("links")}
          </h2>
          <ul className="space-y-2">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={link}>
                  {nav(l.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={heading}>{t("follow")}</h2>
          <ul className="space-y-2">
            {Object.entries(clinic.socials).map(([name, url]) => (
              <li key={name}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${link} capitalize`}
                >
                  {name}
                </a>
              </li>
            ))}
          </ul>
          <ul className="mt-6 space-y-2">
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={link}>
                  {nav(l.key)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div
          className={`${container} flex flex-col gap-2 py-6 text-sm text-white/70 sm:flex-row sm:justify-between`}
        >
          <DemoNotice />
          <p>
            © {new Date().getFullYear()} {clinic.name[locale]}. {t("rights")}
          </p>
        </div>
      </div>
    </footer>
  );
}
