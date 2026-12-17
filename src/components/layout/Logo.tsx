import { Sun } from "lucide-react";
import { useLocale } from "next-intl";
import { clinic } from "@/config/clinic";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";

/** Wordmark: "Nour" means light, hence the sun mark. */
export function Logo({ light = false }: { light?: boolean }) {
  const locale = useLocale() as Locale;
  return (
    <Link href="/" className="group flex items-center gap-2.5">
      <span
        aria-hidden
        className={`grid size-10 shrink-0 place-items-center rounded-xl ${light ? "bg-white/10" : "bg-primary"}`}
      >
        <Sun className="text-accent size-6 transition-transform duration-700 ease-out group-hover:rotate-90" />
      </span>
      <span
        className={`max-w-40 text-base leading-tight font-bold ${light ? "text-white" : "text-primary"}`}
      >
        {clinic.name[locale]}
      </span>
    </Link>
  );
}
