import Image from "next/image";
import { notFound } from "next/navigation";
import {
  CalendarRange,
  CreditCard,
  FileText,
  Languages,
  MapPin,
  Plane,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { clinic } from "@/config/clinic";
import { initPage, pageMetadata } from "@/lib/seo";
import { container, Section } from "@/components/ui/Section";
import { Faq } from "@/components/ui/Faq";
import { BookingForm } from "@/components/booking/BookingForm";

export const generateMetadata = ({
  params,
}: PageProps<"/[locale]/patients-etranger">) =>
  pageMetadata(
    params,
    "diaspora",
    "/patients-etranger",
    clinic.images.diaspora,
  );

type Item = { name: string; detail: string };
const practicalIcons = [Languages, CreditCard, MapPin, FileText];

function PlanList({ items }: { items: Item[] }) {
  return (
    <ul className="divide-ink/10 mt-4 divide-y">
      {items.map((i) => (
        <li key={i.name} className="py-3">
          <span className="text-ink font-semibold">{i.name}</span>
          <span className="text-muted block">{i.detail}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function DiasporaPage({
  params,
}: PageProps<"/[locale]/patients-etranger">) {
  await initPage(params);
  if (!clinic.features.diasporaPage) notFound();
  const t = await getTranslations("diaspora");
  const steps = t.raw("steps.items") as { title: string; text: string }[];
  const practical = t.raw("practical.items") as {
    title: string;
    text: string;
  }[];

  return (
    <>
      <section className="on-dark bg-primary text-white">
        <div
          className={`${container} grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.2fr_1fr]`}
        >
          <div>
            <p
              data-intro="fade"
              className="text-accent mb-3 inline-flex items-center gap-2 text-sm font-semibold tracking-wide uppercase"
            >
              <Plane aria-hidden className="size-4 rtl:-scale-x-100" />
              {t("hero.eyebrow")}
            </p>
            <h1
              data-intro="split"
              className="text-4xl leading-tight font-extrabold tracking-tight sm:text-6xl"
            >
              {t("hero.title")}
            </h1>
            <p data-intro="fade" className="mt-5 text-lg text-white/85">
              {t("hero.text")}
            </p>
            <a
              data-intro="fade"
              href="#demande"
              className="text-primary hover:bg-accent-soft mt-8 inline-flex min-h-12 items-center rounded-full bg-white px-6 font-semibold"
            >
              {t("form.title")}
            </a>
          </div>
          <div data-intro="media" className="overflow-hidden rounded-[1.75rem]">
            <Image
              src={clinic.images.diaspora}
              alt=""
              width={900}
              height={675}
              preload
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <Section title={t("steps.title")}>
        <ol data-stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="shadow-soft rounded-2xl bg-white p-6">
              <span className="bg-primary grid size-10 place-items-center rounded-full font-bold text-white">
                {i + 1}
              </span>
              <h3 className="text-ink mt-4 text-lg font-bold">{s.title}</h3>
              <p className="text-muted mt-2">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        title={t("plan.title")}
        subtitle={t("plan.intro")}
        className="bg-white"
      >
        <div className="grid gap-6 md:grid-cols-2">
          <div className="bg-primary-soft rounded-2xl p-6">
            <h3 className="text-primary flex items-center gap-2 text-lg font-bold">
              <CalendarRange aria-hidden className="size-5" />
              {t("plan.oneStay.title")}
            </h3>
            <PlanList items={t.raw("plan.oneStay.items") as Item[]} />
          </div>
          <div className="bg-accent-soft rounded-2xl p-6">
            <h3 className="text-ink flex items-center gap-2 text-lg font-bold">
              <CalendarRange aria-hidden className="size-5" />
              {t("plan.severalStays.title")}
            </h3>
            <PlanList items={t.raw("plan.severalStays.items") as Item[]} />
          </div>
        </div>
        <p className="text-muted mt-6">{t("plan.note")}</p>
      </Section>

      <Section title={t("practical.title")}>
        <ul data-stagger className="grid gap-6 sm:grid-cols-2">
          {practical.map((p, i) => {
            const Icon = practicalIcons[i % practicalIcons.length];
            return (
              <li
                key={p.title}
                className="shadow-soft flex gap-4 rounded-2xl bg-white p-6"
              >
                <Icon aria-hidden className="text-primary size-6 shrink-0" />
                <div>
                  <h3 className="text-ink font-bold">{p.title}</h3>
                  <p className="text-muted mt-1">{p.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section title={t("faq.title")} className="bg-white">
        <div className="max-w-3xl">
          <Faq items={t.raw("faq.items") as { q: string; a: string }[]} />
        </div>
      </Section>

      <Section id="demande" title={t("form.title")} subtitle={t("form.text")}>
        <div className="max-w-3xl">
          <BookingForm defaultAbroad />
        </div>
      </Section>
    </>
  );
}
