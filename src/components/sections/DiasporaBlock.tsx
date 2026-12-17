import Image from "next/image";
import { ArrowRight, Check, Plane } from "lucide-react";
import { useTranslations } from "next-intl";
import { clinic } from "@/config/clinic";
import { Link } from "@/i18n/navigation";
import { buttonClass } from "@/components/ui/Button";
import { container } from "@/components/ui/Section";

export function DiasporaBlock() {
  const t = useTranslations("home.diaspora");
  if (!clinic.features.diasporaPage) return null;
  const points = t.raw("points") as string[];
  return (
    <section
      data-expand
      className="on-dark bg-primary py-16 text-white sm:py-28"
    >
      <div className={`${container} grid items-center gap-10 lg:grid-cols-2`}>
        <div>
          <p
            data-reveal
            className="text-accent mb-2 inline-flex items-center gap-2 text-sm font-semibold tracking-wide uppercase"
          >
            <Plane aria-hidden className="size-4 rtl:-scale-x-100" />
            {t("eyebrow")}
          </p>
          <h2
            data-split
            className="text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl"
          >
            {t("title")}
          </h2>
          <p data-words className="mt-5 text-lg text-white/85">
            {t("text")}
          </p>
          <ul data-stagger className="mt-6 space-y-2">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-3">
                <Check aria-hidden className="text-accent size-5 shrink-0" />
                {p}
              </li>
            ))}
          </ul>
          <Link
            href="/patients-etranger"
            className={buttonClass("light", "group mt-8")}
          >
            {t("cta")}
            <ArrowRight
              aria-hidden
              className="size-5 transition-transform duration-300 ease-out group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
            />
          </Link>
        </div>
        <div data-parallax className="overflow-hidden rounded-[1.75rem]">
          <Image
            src={clinic.images.diaspora}
            alt={t("imageAlt")}
            width={1000}
            height={750}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
