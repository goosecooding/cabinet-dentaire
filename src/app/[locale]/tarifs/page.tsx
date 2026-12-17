import { notFound } from "next/navigation";
import { CreditCard } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { clinic } from "@/config/clinic";
import { Link } from "@/i18n/navigation";
import { formatPrice, initPage, pageMetadata } from "@/lib/seo";
import { PageHeader, Section } from "@/components/ui/Section";
import { CtaBand } from "@/components/sections/CtaBand";

export const generateMetadata = ({ params }: PageProps<"/[locale]/tarifs">) =>
  pageMetadata(params, "prices", "/tarifs");

export default async function PricesPage({
  params,
}: PageProps<"/[locale]/tarifs">) {
  const locale = await initPage(params);
  if (!clinic.features.showPrices) notFound();
  const t = await getTranslations("prices");
  const tr = await getTranslations("treatments.items");
  const c = await getTranslations("common");
  const price = (n: number) => formatPrice(locale, n);

  const rows = [
    {
      key: "consultation",
      name: t("consultation"),
      unit: t("consultationUnit"),
      value: `${price(clinic.consultationPrice)} ${c("currency")}`,
    },
    ...clinic.treatments.map((x) => ({
      key: x.slug,
      href: `/soins/${x.slug}`,
      name: tr(`${x.slug}.name`),
      unit: tr(`${x.slug}.priceUnit`),
      value: c("range", { from: price(x.price.from), to: price(x.price.to) }),
    })),
  ];

  return (
    <>
      <PageHeader title={t("title")} intro={t("intro")} />
      <Section>
        <div className="shadow-soft overflow-hidden rounded-2xl bg-white">
          <table className="w-full text-start">
            <thead className="bg-primary text-white">
              <tr>
                <th scope="col" className="px-5 py-4 text-start font-semibold">
                  {t("treatment")}
                </th>
                <th scope="col" className="px-5 py-4 text-end font-semibold">
                  {t("price")}
                </th>
              </tr>
            </thead>
            <tbody className="divide-ink/10 divide-y">
              {rows.map((r) => (
                <tr key={r.key}>
                  <th scope="row" className="px-5 py-4 text-start font-normal">
                    {"href" in r && r.href ? (
                      <Link
                        href={r.href}
                        className="text-ink hover:text-primary font-semibold"
                      >
                        {r.name}
                      </Link>
                    ) : (
                      <span className="text-ink font-semibold">{r.name}</span>
                    )}
                    <span className="text-muted block text-sm">{r.unit}</span>
                  </th>
                  <td className="text-primary px-5 py-4 text-end font-bold whitespace-nowrap tabular-nums">
                    {r.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-muted mt-4 text-sm">{c("priceNote")}</p>
        <div className="bg-accent-soft mt-8 flex gap-4 rounded-2xl p-6">
          <CreditCard aria-hidden className="text-primary size-6 shrink-0" />
          <div>
            <h2 className="text-ink font-bold">{t("paymentTitle")}</h2>
            <p className="text-ink/80 mt-1">{t("paymentText")}</p>
          </div>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
