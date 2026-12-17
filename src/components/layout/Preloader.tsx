import { Sun } from "lucide-react";
import { useLocale } from "next-intl";
import { clinic } from "@/config/clinic";
import type { Locale } from "@/i18n/routing";

/**
 * Intro splash, animated by components/motion/Motion.tsx (once per session).
 * Server-rendered so it covers the first paint; CSS hides it if JS never runs.
 */
export function Preloader() {
  const locale = useLocale() as Locale;
  return (
    <div aria-hidden className="preloader">
      <div className="pl-cols">
        {Array.from({ length: 5 }, (_, i) => (
          <div key={i} className="pl-col" />
        ))}
      </div>
      <div className="relative grid justify-items-center gap-6 px-6 text-center">
        <span
          data-pl-mark
          className="grid size-20 place-items-center rounded-3xl bg-white/10"
        >
          <Sun className="text-accent size-11" />
        </span>
        <span
          data-pl-name
          className="max-w-[16ch] text-3xl leading-tight font-extrabold text-white sm:text-5xl"
        >
          {clinic.name[locale]}
        </span>
        <span className="bg-accent/25 h-0.5 w-40 overflow-hidden rounded-full">
          <span
            data-pl-bar
            className="bg-accent block h-full origin-left scale-x-0 rtl:origin-right"
          />
        </span>
      </div>
      {/* page transitions: only the columns and this sun show */}
      <span
        data-pt-mark
        className="pt-mark bg-accent text-primary absolute grid size-20 place-items-center rounded-3xl"
      >
        <Sun className="size-11" />
      </span>
      <span
        data-pl-count
        dir="ltr"
        className="text-accent/90 absolute end-5 bottom-4 text-[22vw] leading-none font-extrabold tabular-nums sm:end-10 sm:bottom-6 sm:text-[11rem]"
      >
        0
      </span>
    </div>
  );
}
