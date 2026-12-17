export const waLink = (number: string, text?: string) =>
  `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export type BookingData = {
  name: string;
  phone: string; // already prefixed with the country code
  treatment: string; // display name
  date: string; // yyyy-mm-dd
  slot: "morning" | "afternoon";
  abroad: boolean;
  country: string;
  arrival: string;
  departure: string;
  message: string;
};

type T = (key: string, values?: Record<string, string>) => string;

/** yyyy-mm-dd → dd/mm/yyyy */
export const formatDate = (iso: string) => iso.split("-").reverse().join("/");

/** Builds the pre-filled WhatsApp text; `t` is the "booking.wa" translator. */
export function buildBookingMessage(d: BookingData, t: T) {
  const lines = [
    t("greeting"),
    t("name", { value: d.name.trim() }),
    t("phone", { value: d.phone }),
    t("treatment", { value: d.treatment }),
    t("date", {
      date: formatDate(d.date),
      slot: t(d.slot === "morning" ? "slotMorning" : "slotAfternoon"),
    }),
  ];
  if (d.abroad) {
    lines.push(
      t("abroad", {
        country: d.country.trim(),
        from: formatDate(d.arrival),
        to: formatDate(d.departure),
      }),
    );
  }
  if (d.message.trim()) lines.push(t("message", { value: d.message.trim() }));
  return lines.join("\n");
}

export type BookingForm = Omit<BookingData, "phone" | "treatment" | "slot"> & {
  code: string; // "+213"
  phoneLocal: string;
  treatment: string; // slug or "consultation"
  slot: "" | BookingData["slot"];
};

export type BookingField = keyof BookingForm;

/** Joins country code and local number, dropping the trunk "0" ("0555…" → "+213 555…"). */
export const fullPhone = (f: BookingForm) =>
  `${f.code} ${f.phoneLocal.trim().replace(/^0+/, "")}`;

/** Returns the invalid fields, in form order. `today` is yyyy-mm-dd. */
export function validateBooking(f: BookingForm, today: string): BookingField[] {
  const bad: BookingField[] = [];
  if (f.name.trim().length < 2) bad.push("name");
  const digits = f.phoneLocal.replace(/[\s.()-]/g, "");
  if (!/^\d{6,14}$/.test(digits)) bad.push("phoneLocal");
  if (!f.treatment) bad.push("treatment");
  if (!f.date || f.date < today) bad.push("date");
  if (!f.slot) bad.push("slot");
  if (f.abroad) {
    if (!f.country.trim()) bad.push("country");
    if (!f.arrival) bad.push("arrival");
    if (!f.departure || (f.arrival && f.departure <= f.arrival))
      bad.push("departure");
  }
  return bad;
}
