import Image from "next/image";
import { Languages } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { clinic } from "@/config/clinic";
import { initPage, ogImage, pageMetadata } from "@/lib/seo";
import { PageHeader, Section } from "@/components/ui/Section";
import { JsonLd } from "@/components/ui/JsonLd";
import { CtaBand } from "@/components/sections/CtaBand";

export const generateMetadata = ({ params }: PageProps<"/[locale]/equipe">) =>
  pageMetadata(params, "team", "/equipe", clinic.doctors[0].image);

export default async function TeamPage({
  params,
}: PageProps<"/[locale]/equipe">) {
  const locale = await initPage(params);
  const t = await getTranslations("team");

  const physicians = clinic.doctors.map((d) => ({
    "@context": "https://schema.org",
    "@type": "Physician",
    name: d.name[locale],
    medicalSpecialty: d.specialty,
    image: ogImage(d.image),
    description: t(`doctors.${d.id}.role`),
    knowsLanguage: d.languages,
    worksFor: { "@id": `${clinic.siteUrl}/#clinic` },
  }));

  return (
    <>
      <PageHeader title={t("title")} intro={t("intro")} />
      <Section>
        <ul data-stagger className="space-y-8">
          {clinic.doctors.map((d, i) => (
            <li
              key={d.id}
              className="shadow-soft grid overflow-hidden rounded-[1.75rem] bg-white md:grid-cols-[320px_1fr]"
            >
              <div data-clip className="overflow-hidden">
                <Image
                  src={d.image}
                  alt={t(`doctors.${d.id}.imageAlt`)}
                  width={640}
                  height={720}
                  preload={i === 0}
                  sizes="(min-width: 768px) 320px, 100vw"
                  className="aspect-[5/6] size-full object-cover object-top md:aspect-auto"
                />
              </div>
              <div className="p-6 sm:p-10">
                <h2 className="text-ink text-2xl font-bold">
                  {d.name[locale]}
                </h2>
                <p className="text-primary mt-1 font-semibold">
                  {t(`doctors.${d.id}.role`)}
                </p>
                <p className="text-muted mt-4">{t(`doctors.${d.id}.bio`)}</p>
                <p className="mt-5 flex flex-wrap items-center gap-2 text-sm">
                  <Languages aria-hidden className="text-primary size-5" />
                  <span className="text-ink font-semibold">
                    {t("languages")} :
                  </span>
                  {d.languages.map((l) => (
                    <span
                      key={l}
                      className="bg-accent-soft text-ink rounded-full px-3 py-1"
                    >
                      {t(`languageNames.${l}`)}
                    </span>
                  ))}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <p className="text-muted mt-6 text-sm">{t("photoNote")}</p>
      </Section>
      <CtaBand />
      <JsonLd data={physicians} />
    </>
  );
}
