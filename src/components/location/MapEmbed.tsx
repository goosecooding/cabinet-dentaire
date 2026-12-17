"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { useTranslations } from "next-intl";
import { clinic } from "@/config/clinic";

/** Privacy: Google Maps is only requested after an explicit click. */
export function MapEmbed() {
  const t = useTranslations("location");
  const [shown, setShown] = useState(false);
  return (
    <div className="bg-accent-soft shadow-soft relative aspect-[4/3] overflow-hidden rounded-2xl sm:aspect-video">
      {shown ? (
        <iframe
          src={clinic.contact.mapEmbedUrl}
          title={t("mapTitle")}
          className="size-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="flex size-full flex-col items-center justify-center gap-4 p-6 text-center">
          <MapPin aria-hidden className="text-primary size-10" />
          <button
            type="button"
            onClick={() => setShown(true)}
            className="bg-primary hover:bg-primary-dark rounded-full px-6 py-3 font-semibold text-white transition-[background-color,transform] duration-150 ease-out active:scale-[0.97]"
          >
            {t("showMap")}
          </button>
          <p className="text-ink/80 max-w-xs text-sm">{t("mapNote")}</p>
        </div>
      )}
    </div>
  );
}
