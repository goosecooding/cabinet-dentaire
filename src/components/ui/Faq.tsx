import { ChevronDown } from "lucide-react";
import { JsonLd } from "./JsonLd";
import { faqJsonLd } from "@/lib/seo";
import { clinic } from "@/config/clinic";

export type FaqItem = { q: string; a: string; price?: boolean };

/** Drops answers that quote a price when clinic.features.showPrices is off. */
export const visibleFaq = (items: FaqItem[]) =>
  items.filter((i) => clinic.features.showPrices || !i.price);

/** Accessible accordion (native <details>, zero JS) + FAQPage structured data. */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <>
      <div className="divide-ink/10 shadow-soft divide-y rounded-2xl bg-white">
        {items.map((item) => (
          <details key={item.q} className="group px-5 sm:px-6">
            <summary className="text-ink flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-start font-semibold [&::-webkit-details-marker]:hidden">
              {item.q}
              <ChevronDown
                aria-hidden
                className="text-primary size-5 shrink-0 transition-transform duration-300 ease-out group-open:rotate-180"
              />
            </summary>
            <p className="text-muted pb-5">{item.a}</p>
          </details>
        ))}
      </div>
      <JsonLd data={faqJsonLd(items)} />
    </>
  );
}
