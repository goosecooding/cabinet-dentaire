import { useTranslations } from "next-intl";
import { container } from "@/components/ui/Section";

export function TrustBar() {
  const t = useTranslations("home.trust");
  const items = t.raw("items") as { value: string; label: string }[];
  return (
    <section aria-label={t("label")} className="border-ink/5 border-y bg-white">
      <div className={`${container} py-8`}>
        <ul
          data-stagger
          className="grid grid-cols-2 gap-6 text-center lg:grid-cols-4"
        >
          {items.map((i) => (
            <li key={i.label}>
              <p
                data-count
                className="text-primary text-3xl font-extrabold tabular-nums sm:text-5xl"
                dir="auto"
              >
                {i.value}
              </p>
              <p className="text-muted">{i.label}</p>
            </li>
          ))}
        </ul>
        <p className="text-muted mt-5 text-center text-xs">{t("note")}</p>
      </div>
    </section>
  );
}
