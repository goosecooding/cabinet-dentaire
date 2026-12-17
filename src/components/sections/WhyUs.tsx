import {
  CalendarCheck,
  HeartHandshake,
  Microscope,
  ReceiptText,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Section } from "@/components/ui/Section";

const icons = [HeartHandshake, Microscope, ReceiptText, CalendarCheck];

export function WhyUs() {
  const t = useTranslations("home.why");
  const items = t.raw("items") as { title: string; text: string }[];
  return (
    <Section title={t("title")} className="bg-accent-soft">
      <ul
        data-stagger
        data-pop-group
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {items.map((item, i) => {
          const Icon = icons[i % icons.length];
          return (
            <li key={item.title}>
              <span
                data-pop
                className="text-primary shadow-soft mb-4 grid size-12 place-items-center rounded-full bg-white"
              >
                <Icon aria-hidden className="size-6" />
              </span>
              <h3 className="text-ink text-lg font-bold">{item.title}</h3>
              <p className="text-ink/80 mt-2">{item.text}</p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
