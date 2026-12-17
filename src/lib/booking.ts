import { clinic } from "@/config/clinic";

const doctolib = clinic.booking.provider === "doctolib" && clinic.doctolibUrl;

/** Where every "book" CTA points, according to booking.provider. */
export function bookingHref(slug?: string) {
  if (doctolib) return clinic.doctolibUrl!;
  return slug
    ? { pathname: "/rendez-vous", query: { soin: slug } }
    : "/rendez-vous";
}

export const isExternalBooking = Boolean(doctolib);

export const telHref = `tel:${clinic.contact.phone}`;
