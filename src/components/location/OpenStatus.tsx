"use client";

import { useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { clinic } from "@/config/clinic";
import { isOpen } from "@/lib/hours";

const subscribe = (onChange: () => void) => {
  const id = setInterval(onChange, 60_000);
  return () => clearInterval(id);
};

/** Live "Open now / Closed" badge, computed in the clinic's time zone on the client. */
export function OpenStatus() {
  const t = useTranslations("common");
  const open = useSyncExternalStore(
    subscribe,
    () => isOpen(clinic.hours, clinic.timeZone),
    () => null, // static HTML: render an invisible placeholder (no layout shift)
  );
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold ${
        open === null
          ? "invisible"
          : open
            ? "bg-emerald-100 text-emerald-900"
            : "bg-rose-100 text-rose-900"
      }`}
    >
      <span aria-hidden className="relative flex size-2">
        {open && (
          // live "on air" ring: signals the status is real-time
          <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500" />
        )}
        <span
          className={`relative size-2 rounded-full ${open ? "bg-emerald-600" : "bg-rose-600"}`}
        />
      </span>
      {open ? t("openNow") : t("closedNow")}
    </span>
  );
}
