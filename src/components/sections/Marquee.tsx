import { Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { clinic } from "@/config/clinic";

/** Decorative band of treatment names; Motion.tsx makes it loop and react to scroll speed. */
export function Marquee() {
  const t = useTranslations("treatments.items");
  const names = clinic.treatments.map((tr) => t(`${tr.slug}.name`));
  const run = (copy: number) =>
    names.map((name, i) => (
      <span key={`${copy}-${i}`} className="flex shrink-0 items-center">
        <span className={i % 2 ? "marquee-outline" : "text-primary"}>
          {name}
        </span>
        <Sun className="text-accent mx-6 size-[0.55em] shrink-0 sm:mx-10" />
      </span>
    ));
  return (
    <div
      aria-hidden
      data-marquee
      className="overflow-hidden py-10 text-[13vw] leading-none font-extrabold tracking-tight whitespace-nowrap sm:py-14 lg:text-[8.5rem]"
    >
      {/* two identical runs: the loop moves by exactly one run (50%) */}
      <div className="flex w-max">
        {run(0)}
        {run(1)}
      </div>
    </div>
  );
}
