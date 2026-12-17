import { useLocale, useTranslations } from "next-intl";
import { clinic } from "@/config/clinic";
import { dayName, weekSchedule } from "@/lib/hours";

export function HoursList({ className = "" }: { className?: string }) {
  const locale = useLocale();
  const t = useTranslations("common");
  return (
    <dl className={`grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 ${className}`}>
      {weekSchedule(clinic.hours).map(({ day, slots }) => (
        <div key={day} className="contents">
          <dt className="capitalize">{dayName(locale, day)}</dt>
          <dd
            className="text-end tabular-nums"
            dir={slots.length ? "ltr" : undefined}
          >
            {slots.length ? slots.join(", ") : t("closed")}
          </dd>
        </div>
      ))}
    </dl>
  );
}
