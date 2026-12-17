import { Quote, Star } from "lucide-react";
import { useTranslations } from "next-intl";
import { clinic } from "@/config/clinic";
import { Section } from "@/components/ui/Section";

export function Testimonials() {
  const t = useTranslations("testimonials");
  const home = useTranslations("home.testimonials");
  const items = t.raw("items") as {
    name: string;
    meta: string;
    text: string;
  }[];
  return (
    <Section title={home("title")} className="bg-accent-soft">
      <p
        data-reveal
        className="text-ink -mt-4 mb-8 inline-flex rounded-full bg-white px-3 py-1 text-sm font-semibold"
      >
        {t("label")} · {t("disclaimer")}
      </p>
      <ul
        data-stagger="tilt"
        data-pop-group
        className="grid gap-6 md:grid-cols-3"
      >
        {items.map((r) => (
          <li key={r.name} data-tilt>
            <figure className="shadow-soft flex h-full flex-col rounded-2xl bg-white p-6">
              <div className="flex items-center justify-between">
                <div
                  className="flex gap-0.5 text-amber-500"
                  role="img"
                  aria-label={`${clinic.testimonialRating}/5`}
                >
                  {Array.from({ length: clinic.testimonialRating }, (_, i) => (
                    <Star
                      key={i}
                      data-pop
                      aria-hidden
                      className="size-4 fill-current"
                    />
                  ))}
                </div>
                <Quote
                  aria-hidden
                  className="text-accent size-6 rtl:-scale-x-100"
                />
              </div>
              <blockquote className="text-ink mt-4 flex-1">{r.text}</blockquote>
              <figcaption className="mt-5">
                <span className="text-ink font-bold">{r.name}</span>
                <span className="text-muted block text-sm">{r.meta}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}
