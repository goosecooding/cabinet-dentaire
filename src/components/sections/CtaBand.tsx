import { MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { clinic } from "@/config/clinic";
import { waLink } from "@/lib/whatsapp";
import { buttonClass } from "@/components/ui/Button";
import { container } from "@/components/ui/Section";
import { BookingButton } from "@/components/booking/BookingButton";

export function CtaBand({
  title,
  text,
  slug,
}: {
  title?: string;
  text?: string;
  slug?: string;
}) {
  const t = useTranslations("home.cta");
  const c = useTranslations("common");
  return (
    <section className="py-14 sm:py-20">
      <div className={container}>
        <div
          data-expand="3%"
          className="on-dark bg-primary rounded-[1.75rem] px-6 py-14 text-center text-white sm:px-12 sm:py-20"
        >
          <h2
            data-split
            className="text-3xl leading-tight font-extrabold tracking-tight sm:text-5xl"
          >
            {title ?? t("title")}
          </h2>
          <p data-words className="mx-auto mt-4 max-w-xl text-lg text-white/85">
            {text ?? t("text")}
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <BookingButton slug={slug} variant="light" magnetic />
            <a
              href={waLink(clinic.contact.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              data-magnetic
              className={buttonClass("whatsapp")}
            >
              <MessageCircle aria-hidden className="size-5" />
              {c("whatsapp")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
