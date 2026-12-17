import Image from "next/image";
import { notFound } from "next/navigation";
import {
  Banknote,
  CalendarDays,
  Check,
  ChevronRight,
  Hourglass,
  Phone,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { clinic } from "@/config/clinic";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { telHref } from "@/lib/booking";
import { buildMetadata, formatPrice, initPage } from "@/lib/seo";
import { container, Section } from "@/components/ui/Section";
import { buttonClass } from "@/components/ui/Button";
import { Faq } from "@/components/ui/Faq";
import { TreatmentIcon } from "@/components/ui/TreatmentIcon";
import { BookingButton } from "@/components/booking/BookingButton";
import { TreatmentsGrid } from "@/components/sections/TreatmentsGrid";
import { CtaBand } from "@/components/sections/CtaBand";

type Props = PageProps<"/[locale]/soins/[slug]">;

export const dynamicParams = false;

export function generateStaticParams() {
  return clinic.treatments.map((tr) => ({ slug: tr.slug }));
}

const find = (slug: string) => clinic.treatments.find((tr) => tr.slug === slug);

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const treatment = find(slug);
  if (!treatment) return {};
  const t = await getTranslations({
    locale,
    namespace: `treatments.items.${slug}`,
  });
  return buildMetadata(
    locale as Locale,
    `/soins/${slug}`,
    t("name"),
    t("metaDescription"),
    treatment.image,
  );
}

export default async function TreatmentPage({ params }: Props) {
  const locale = await initPage(params);
  const { slug } = await params;
  const treatment = find(slug);
  if (!treatment) notFound();

  const t = await getTranslations(`treatments.items.${slug}`);
  const labels = await getTranslations("treatments.labels");
  const nav = await getTranslations("nav");
  const c = await getTranslations("common");
  const forWho = t.raw("forWho") as string[];
  const steps = t.raw("steps") as { title: string; text: string }[];
  const { price } = treatment;

  const facts = [
    { icon: CalendarDays, label: labels("visits"), value: t("visits") },
    { icon: Hourglass, label: labels("duration"), value: t("duration") },
    ...(clinic.features.showPrices
      ? [
          {
            icon: Banknote,
            label: labels("price"),
            value: c("range", {
              from: formatPrice(locale, price.from),
              to: formatPrice(locale, price.to),
            }),
            note: t("priceUnit"),
          },
        ]
      : []),
  ];

  return (
    <>
      <section className="bg-primary-soft">
        <div
          className={`${container} grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-2`}
        >
          <div>
            <nav
              data-intro="fade"
              aria-label={c("breadcrumb")}
              className="text-muted mb-4 text-sm"
            >
              <ol className="flex items-center gap-1.5">
                <li>
                  <Link href="/soins" className="hover:text-primary">
                    {nav("treatments")}
                  </Link>
                </li>
                <li aria-hidden>
                  <ChevronRight className="size-4 rtl:rotate-180" />
                </li>
                <li aria-current="page" className="text-ink font-medium">
                  {t("name")}
                </li>
              </ol>
            </nav>
            <span
              data-intro="pop"
              className="text-primary shadow-soft mb-5 grid size-14 place-items-center rounded-2xl bg-white"
            >
              <TreatmentIcon name={treatment.icon} className="size-7" />
            </span>
            <h1
              data-intro="split"
              className="text-ink text-4xl leading-tight font-extrabold tracking-tight sm:text-6xl"
            >
              {t("name")}
            </h1>
            <p data-intro="fade" className="text-muted mt-5 text-lg">
              {t("intro")}
            </p>
            <div
              data-intro="fade"
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <BookingButton slug={slug} magnetic />
              <a
                href={telHref}
                data-magnetic
                className={buttonClass("secondary")}
              >
                <Phone aria-hidden className="size-5" />
                {c("call")}
              </a>
            </div>
          </div>
          <div
            data-intro="media"
            className="shadow-soft overflow-hidden rounded-[1.75rem]"
          >
            <Image
              src={treatment.image}
              alt={t("imageAlt")}
              width={1000}
              height={750}
              preload
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="text-ink text-2xl font-bold">{labels("forWho")}</h2>
            <ul className="mt-5 space-y-3">
              {forWho.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check
                    aria-hidden
                    className="text-primary mt-1 size-5 shrink-0"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-4 self-start">
            <dl className="grid gap-4">
              {facts.map((f) => (
                <div
                  key={f.label}
                  className="shadow-soft rounded-2xl bg-white p-5 ps-15"
                >
                  <dt className="text-muted relative text-sm">
                    <f.icon
                      aria-hidden
                      className="text-primary absolute -start-10 top-0.5 size-6"
                    />
                    {f.label}
                  </dt>
                  <dd className="text-ink font-bold">{f.value}</dd>
                  {"note" in f && (
                    <dd className="text-muted text-sm">{f.note}</dd>
                  )}
                </div>
              ))}
            </dl>
            {clinic.features.showPrices && (
              <p className="text-muted text-sm">{c("priceNote")}</p>
            )}
          </div>
        </div>
      </Section>

      <Section title={labels("howItWorks")} className="bg-white">
        <ol data-stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="bg-bg rounded-2xl p-6">
              <span className="bg-primary grid size-10 place-items-center rounded-full font-bold text-white">
                {i + 1}
              </span>
              <h3 className="text-ink mt-4 text-lg font-bold">{s.title}</h3>
              <p className="text-muted mt-2">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title={labels("faq")}>
        <div className="max-w-3xl">
          <Faq items={t.raw("faq") as { q: string; a: string }[]} />
        </div>
      </Section>

      <CtaBand
        title={labels("ctaTitle")}
        text={labels("ctaText")}
        slug={slug}
      />

      <Section title={labels("otherTreatments")} className="pt-0!">
        <TreatmentsGrid exclude={slug} />
      </Section>
    </>
  );
}
