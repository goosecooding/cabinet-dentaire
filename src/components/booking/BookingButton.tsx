import type { ReactNode } from "react";
import { CalendarDays } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { bookingHref, isExternalBooking } from "@/lib/booking";
import { buttonClass, type ButtonVariant } from "@/components/ui/Button";

/** A link to the booking flow that follows clinic.booking.provider (WhatsApp form, Doctolib, API form). */
export function BookingLink({
  slug,
  className,
  magnetic,
  children,
}: {
  slug?: string;
  className?: string;
  magnetic?: boolean;
  children: ReactNode;
}) {
  const href = bookingHref(slug);
  const m = magnetic ? { "data-magnetic": "" } : {};
  if (isExternalBooking) {
    return (
      <a
        {...m}
        href={href as string}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {children}
      </a>
    );
  }
  return (
    <Link {...m} href={href} className={className}>
      {children}
    </Link>
  );
}

export function BookingButton({
  slug,
  variant = "primary",
  className,
  label,
  magnetic,
}: {
  slug?: string;
  variant?: ButtonVariant;
  className?: string;
  label?: string;
  /** Desktop: the button leans toward the pointer (Motion.tsx). */
  magnetic?: boolean;
}) {
  const t = useTranslations("common");
  return (
    <BookingLink
      slug={slug}
      magnetic={magnetic}
      className={buttonClass(variant, className)}
    >
      <CalendarDays aria-hidden className="size-5" />
      {label ?? t("bookCta")}
    </BookingLink>
  );
}
