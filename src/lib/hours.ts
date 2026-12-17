export type HoursRule = { days: number[]; open: string; close: string };

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

/** Day of week (0 = Sunday) and minutes since midnight in the given time zone. */
export function zonedNow(timeZone: string, date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)!.value;
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(
    get("weekday"),
  );
  return { day, minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

export function isOpen(
  hours: HoursRule[],
  timeZone: string,
  date = new Date(),
) {
  const { day, minutes } = zonedNow(timeZone, date);
  return hours.some(
    (r) =>
      r.days.includes(day) &&
      minutes >= toMinutes(r.open) &&
      minutes < toMinutes(r.close),
  );
}

/** Opening hours per day, in display order (week starts Saturday in Algeria). */
export function weekSchedule(
  hours: HoursRule[],
  order = [6, 0, 1, 2, 3, 4, 5],
) {
  return order.map((day) => ({
    day,
    slots: hours
      .filter((r) => r.days.includes(day))
      .map((r) => `${r.open} – ${r.close}`),
  }));
}

/** Localized weekday name. 2024-01-07 was a Sunday. */
export const dayName = (locale: string, day: number) =>
  new Intl.DateTimeFormat(locale, { weekday: "long", timeZone: "UTC" }).format(
    new Date(Date.UTC(2024, 0, 7 + day)),
  );
