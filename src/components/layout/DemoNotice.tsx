import { Info } from "lucide-react";
import { useTranslations } from "next-intl";
import { clinic } from "@/config/clinic";

export function DemoNotice() {
  const t = useTranslations("footer");
  if (!clinic.features.demoNotice) return null;
  return (
    <p className="flex items-center gap-2 font-medium text-white">
      <Info aria-hidden className="text-accent size-4 shrink-0" />
      <span>
        {t("demoNotice")}{" "}
        <a
          href={clinic.demo.url}
          target="_blank"
          rel="noopener"
          className="hover:text-accent underline underline-offset-4"
        >
          {clinic.demo.author}
        </a>
      </span>
    </p>
  );
}
