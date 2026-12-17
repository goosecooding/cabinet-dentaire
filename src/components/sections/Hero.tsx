import Image from "next/image";
import { Clock, MapPin, Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import { clinic } from "@/config/clinic";
import { telHref } from "@/lib/booking";
import { container } from "@/components/ui/Section";
import { buttonClass } from "@/components/ui/Button";
import { BookingButton } from "@/components/booking/BookingButton";

export function Hero() {
  const t = useTranslations("home.hero");
  const c = useTranslations("common");
  return (
    <section data-hero className="bg-primary-soft overflow-hidden">
      <div
        className={`${container} grid items-center gap-10 py-10 sm:py-16 lg:grid-cols-[1.1fr_1fr] lg:py-24`}
      >
        <div data-hero-text>
          <p
            data-intro="fade"
            className="text-primary shadow-soft mb-5 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-sm font-semibold"
          >
            <MapPin aria-hidden className="size-4" />
            {t("eyebrow")}
          </p>
          <h1
            data-intro="split"
            className="text-ink text-[2.4rem] leading-[1.05] font-extrabold tracking-tight sm:text-6xl"
          >
            {t("title")}
          </h1>
          <p data-intro="fade" className="text-muted mt-6 text-lg sm:text-xl">
            {t("subtitle")}
          </p>
          <div
            data-intro="fade"
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <BookingButton magnetic />
            <a
              href={telHref}
              data-magnetic
              className={buttonClass("secondary")}
            >
              <Phone aria-hidden className="size-5" />
              {c("call")}
            </a>
          </div>
          <p
            data-intro="fade"
            className="text-muted mt-6 flex items-center gap-2 text-sm"
          >
            <Clock aria-hidden className="text-primary size-4" />
            {t("badge")}
          </p>
        </div>
        <div data-hero-media className="relative">
          <div
            aria-hidden
            data-intro="pop"
            data-depth="-22"
            className="bg-accent absolute -end-6 -bottom-6 size-40 rounded-[2rem] sm:size-56"
          />
          <div
            data-intro="media"
            data-depth="12"
            className="shadow-soft relative overflow-hidden rounded-[1.75rem]"
          >
            <Image
              src={clinic.images.hero}
              alt={t("imageAlt")}
              width={1200}
              height={900}
              preload
              quality={60}
              sizes="(min-width: 1024px) 540px, (min-width: 640px) 90vw, 100vw"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
