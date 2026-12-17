import { Info } from "lucide-react";
import { useTranslations } from "next-intl";
import { clinic } from "@/config/clinic";
import { BeforeAfterSlider } from "./BeforeAfterSlider";

/** Grid of comparisons + the mandatory "demo images" disclaimer. */
export function BeforeAfterGallery({ limit }: { limit?: number }) {
  const t = useTranslations("beforeAfter");
  const items = clinic.beforeAfter.slice(0, limit);
  return (
    <>
      <ul data-stagger className="grid gap-8 md:grid-cols-2">
        {items.map((item) => (
          <li key={item.id}>
            <BeforeAfterSlider
              src={item.image}
              alt={t(`items.${item.id}.alt`)}
              title={t(`items.${item.id}.title`)}
            />
            <h3 className="text-ink mt-4 text-lg font-bold">
              {t(`items.${item.id}.title`)}
            </h3>
            <p className="text-muted">{t(`items.${item.id}.text`)}</p>
          </li>
        ))}
      </ul>
      <p className="bg-accent-soft text-ink mt-8 flex items-start gap-2 rounded-xl p-4 text-sm">
        <Info aria-hidden className="text-primary mt-0.5 size-4 shrink-0" />
        {t("note")}
      </p>
    </>
  );
}
