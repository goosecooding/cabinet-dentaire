import { CalendarDays, MessageCircle, Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import { clinic } from "@/config/clinic";
import { telHref } from "@/lib/booking";
import { waLink } from "@/lib/whatsapp";
import { BookingLink } from "@/components/booking/BookingButton";

const item =
  "flex flex-col items-center justify-center gap-1 py-2.5 text-sm font-semibold transition-transform duration-150 ease-out active:scale-95";

/** Fixed bottom bar on phones: Call · WhatsApp · Book. */
export function MobileActionBar() {
  const t = useTranslations("common");
  return (
    <nav
      data-mobile-bar
      aria-label={t("quickActions")}
      className="border-ink/10 fixed inset-x-0 bottom-0 z-40 border-t bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_20px_rgb(15_23_42/0.08)] md:hidden"
    >
      <ul className="grid grid-cols-3">
        <li>
          <a href={telHref} className={`${item} text-ink`}>
            <Phone aria-hidden className="text-primary size-5" />
            {t("call")}
          </a>
        </li>
        <li>
          <a
            href={waLink(clinic.contact.whatsapp)}
            target="_blank"
            rel="noopener noreferrer"
            className={`${item} text-ink`}
          >
            <MessageCircle aria-hidden className="size-5 text-[#128C7E]" />
            {t("whatsapp")}
          </a>
        </li>
        <li>
          <BookingLink className={`${item} bg-primary h-full text-white`}>
            <CalendarDays aria-hidden className="size-5" />
            {t("appointment")}
          </BookingLink>
        </li>
      </ul>
    </nav>
  );
}
