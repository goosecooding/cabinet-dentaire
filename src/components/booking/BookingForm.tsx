import { useTranslations } from "next-intl";
import { clinic } from "@/config/clinic";
import { AppointmentForm } from "./AppointmentForm";

/** Server wrapper: passes translated treatment names so the client bundle stays small. */
export function BookingForm({ defaultAbroad }: { defaultAbroad?: boolean }) {
  const t = useTranslations("treatments.items");
  const treatments = clinic.treatments.map((tr) => ({
    slug: tr.slug,
    name: t(`${tr.slug}.name`),
  }));
  return (
    <AppointmentForm treatments={treatments} defaultAbroad={defaultAbroad} />
  );
}
