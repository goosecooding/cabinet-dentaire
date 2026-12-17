import { MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { clinic } from "@/config/clinic";
import { telHref } from "@/lib/booking";
import { waLink } from "@/lib/whatsapp";
import { initPage, pageMetadata } from "@/lib/seo";
import { PageHeader, Section } from "@/components/ui/Section";
import { BookingForm } from "@/components/booking/BookingForm";

export const generateMetadata = ({
  params,
}: PageProps<"/[locale]/rendez-vous">) =>
  pageMetadata(params, "booking", "/rendez-vous");

export default async function BookingPage({
  params,
}: PageProps<"/[locale]/rendez-vous">) {
  await initPage(params);
  const t = await getTranslations("booking");
  const c = await getTranslations("common");
  const steps = t.raw("aside.steps") as string[];
  return (
    <>
      <PageHeader title={t("title")} intro={t("intro")} />
      <Section>
        <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <BookingForm />
          <aside className="space-y-6 self-start">
            <div className="bg-accent-soft rounded-2xl p-6">
              <h2 className="text-ink text-lg font-bold">{t("aside.title")}</h2>
              <ol className="mt-4 space-y-3">
                {steps.map((s, i) => (
                  <li key={s} className="flex gap-3">
                    <span className="bg-primary grid size-7 shrink-0 place-items-center rounded-full text-sm font-bold text-white">
                      {i + 1}
                    </span>
                    <span className="text-ink">{s}</span>
                  </li>
                ))}
              </ol>
              <p className="text-ink/80 mt-5 flex gap-2 text-sm">
                <ShieldCheck
                  aria-hidden
                  className="text-primary size-5 shrink-0"
                />
                {t("aside.privacy")}
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <a
                href={telHref}
                className="text-ink shadow-soft flex items-center gap-3 rounded-2xl bg-white p-4 font-semibold"
              >
                <Phone aria-hidden className="text-primary size-5" />
                {c("call")} ·{" "}
                <span dir="ltr">{clinic.contact.phoneDisplay}</span>
              </a>
              <a
                href={waLink(clinic.contact.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink shadow-soft flex items-center gap-3 rounded-2xl bg-white p-4 font-semibold"
              >
                <MessageCircle aria-hidden className="size-5 text-[#128C7E]" />
                {c("whatsapp")}
              </a>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
