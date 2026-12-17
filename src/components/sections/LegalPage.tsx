import { getTranslations } from "next-intl/server";
import { PageHeader, Section } from "@/components/ui/Section";

/** Renders messages → <namespace>.sections as a simple text page. */
export async function LegalPage({
  namespace,
}: {
  namespace: "legal" | "privacy";
}) {
  const t = await getTranslations(namespace);
  const sections = t.raw("sections") as { h: string; p: string }[];
  return (
    <>
      <PageHeader title={t("title")} />
      <Section>
        <div className="max-w-3xl space-y-8">
          {sections.map((s) => (
            <section key={s.h}>
              <h2 className="text-ink text-xl font-bold">{s.h}</h2>
              <p className="text-muted mt-2">{s.p}</p>
            </section>
          ))}
        </div>
      </Section>
    </>
  );
}
