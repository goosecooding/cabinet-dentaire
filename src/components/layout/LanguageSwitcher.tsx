"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

export function LanguageSwitcher() {
  const t = useTranslations("common");
  const pathname = usePathname();
  const other = useLocale() === "fr" ? "ar" : "fr";
  return (
    <Link
      href={pathname}
      locale={other}
      hrefLang={other}
      className="border-ink/15 text-ink hover:bg-primary-soft grid size-11 place-items-center rounded-full border text-base font-bold"
    >
      {/* visible label first, so the accessible name contains it (WCAG 2.5.3) */}
      <span lang={other}>
        {t("switchLanguageShort")}
        <span className="sr-only"> · {t("switchLanguage")}</span>
      </span>
    </Link>
  );
}
