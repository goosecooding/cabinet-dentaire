import { ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { clinic, type Treatment } from "@/config/clinic";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { formatPrice } from "@/lib/seo";
import { TreatmentIcon } from "@/components/ui/TreatmentIcon";

export function TreatmentCard({
  treatment,
  showPrice = false,
}: {
  treatment: Treatment;
  showPrice?: boolean;
}) {
  const t = useTranslations("treatments.items");
  const c = useTranslations("common");
  const locale = useLocale() as Locale;
  return (
    <Link
      href={`/soins/${treatment.slug}`}
      className="group shadow-soft hover:shadow-lift grid h-full grid-cols-[auto_1fr] content-start gap-x-4 rounded-2xl bg-white p-5 transition-[box-shadow,transform] duration-300 ease-out hover:-translate-y-1 active:scale-[0.99] sm:flex sm:flex-col sm:p-6"
    >
      <span className="bg-primary-soft text-primary group-hover:bg-primary row-span-4 grid size-12 place-items-center rounded-xl transition-colors duration-300 group-hover:text-white sm:mb-4">
        <TreatmentIcon name={treatment.icon} className="size-6" />
      </span>
      <h3 className="text-ink text-lg font-bold">
        {t(`${treatment.slug}.name`)}
      </h3>
      <p className="text-muted mt-2 flex-1">{t(`${treatment.slug}.short`)}</p>
      {showPrice && clinic.features.showPrices && (
        <p className="text-ink mt-3 text-sm">
          {c("from")}{" "}
          <strong className="text-primary font-bold">
            {formatPrice(locale, treatment.price.from)} {c("currency")}
          </strong>
        </p>
      )}
      <span className="text-primary mt-4 inline-flex items-center gap-1.5 font-semibold">
        {c("learnMore")}
        <ArrowRight
          aria-hidden
          className="size-4 transition-transform duration-300 ease-out group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
        />
      </span>
    </Link>
  );
}

export function TreatmentsGrid({
  showPrice = false,
  exclude,
  rail = false,
}: {
  showPrice?: boolean;
  exclude?: string;
  /** Home page: on desktop the section pins and the cards slide sideways (Motion.tsx). */
  rail?: boolean;
}) {
  const list = (
    <ul
      data-stagger
      data-hscroll-track={rail || undefined}
      className={`grid gap-4 sm:grid-cols-2 lg:grid-cols-3 ${rail ? "lg:flex lg:w-max lg:gap-6" : ""}`}
    >
      {clinic.treatments
        .filter((tr) => tr.slug !== exclude)
        .map((tr) => (
          <li
            key={tr.slug}
            data-tilt
            className={rail ? "lg:w-[23rem]" : undefined}
          >
            <TreatmentCard treatment={tr} showPrice={showPrice} />
          </li>
        ))}
    </ul>
  );
  if (!rail) return list;
  return (
    <div data-hscroll className="lg:overflow-visible">
      {list}
      <div className="bg-ink/10 mt-10 hidden h-0.5 overflow-hidden rounded-full lg:block">
        <div
          data-hscroll-bar
          className="bg-primary h-full origin-left rtl:origin-right"
        />
      </div>
    </div>
  );
}
