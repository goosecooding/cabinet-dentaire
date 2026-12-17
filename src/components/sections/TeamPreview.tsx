import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { clinic } from "@/config/clinic";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { Section } from "@/components/ui/Section";

export function TeamPreview() {
  const t = useTranslations("home.team");
  const team = useTranslations("team.doctors");
  const locale = useLocale() as Locale;
  return (
    <Section title={t("title")} subtitle={t("subtitle")}>
      <ul data-stagger className="grid gap-6 sm:grid-cols-3">
        {clinic.doctors.map((d) => (
          <li
            key={d.id}
            className="group shadow-soft grid grid-cols-[6rem_1fr] items-center overflow-hidden rounded-2xl bg-white sm:block"
          >
            <div data-clip className="size-full overflow-hidden">
              <Image
                src={d.image}
                alt={team(`${d.id}.imageAlt`)}
                width={600}
                height={720}
                sizes="(min-width: 640px) 33vw, 96px"
                className="aspect-square size-full object-cover object-top transition-[scale] duration-700 ease-out group-hover:scale-[1.04] sm:aspect-[5/6]"
              />
            </div>
            <div className="p-4 sm:p-5">
              <h3 className="text-ink text-lg font-bold">{d.name[locale]}</h3>
              <p className="text-primary">{team(`${d.id}.role`)}</p>
            </div>
          </li>
        ))}
      </ul>
      <Link
        href="/equipe"
        className="group text-primary mt-8 inline-flex items-center gap-1.5 font-semibold"
      >
        {t("cta")}
        <ArrowRight
          aria-hidden
          className="size-4 transition-transform duration-300 ease-out group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
        />
      </Link>
    </Section>
  );
}
