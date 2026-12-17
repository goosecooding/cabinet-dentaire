// Run with: npm test  (Node's built-in test runner, no extra dependency)
import { test } from "node:test";
import assert from "node:assert/strict";
import { isOpen, zonedNow } from "./hours.ts";
import { buildBookingMessage, waLink } from "./whatsapp.ts";

const hours = [{ days: [6, 0, 1, 2, 3, 4], open: "09:00", close: "18:00" }];
const tz = "Africa/Algiers"; // UTC+1, no DST

test("Algiers time is UTC+1", () => {
  assert.deepEqual(zonedNow(tz, new Date("2026-07-12T08:30:00Z")), {
    day: 0,
    minutes: 570,
  });
});

test("open/closed in Algiers time", () => {
  assert.equal(isOpen(hours, tz, new Date("2026-07-12T08:00:00Z")), true); // Sun 09:00
  assert.equal(isOpen(hours, tz, new Date("2026-07-12T07:59:00Z")), false); // Sun 08:59
  assert.equal(isOpen(hours, tz, new Date("2026-07-12T17:00:00Z")), false); // Sun 18:00
  assert.equal(isOpen(hours, tz, new Date("2026-07-10T10:00:00Z")), false); // Friday
  assert.equal(isOpen(hours, tz, new Date("2026-07-11T10:00:00Z")), true); // Saturday
});

test("WhatsApp message includes diaspora dates and is URL-encoded", () => {
  const t = (k: string, v: Record<string, string> = {}) =>
    `${k}:${Object.values(v).join("|")}`;
  const msg = buildBookingMessage(
    {
      name: " Yacine ",
      phone: "+33 612345678",
      treatment: "Implants",
      date: "2026-07-12",
      slot: "morning",
      abroad: true,
      country: "France",
      arrival: "2026-07-10",
      departure: "2026-08-05",
      message: "",
    },
    t,
  );
  assert.equal(
    msg,
    "greeting:\nname:Yacine\nphone:+33 612345678\ntreatment:Implants\ndate:12/07/2026|slotMorning:\nabroad:France|10/07/2026|05/08/2026",
  );
  assert.equal(
    waLink("213555", "a b&c"),
    "https://wa.me/213555?text=a%20b%26c",
  );
});

test("booking validation", async () => {
  const { validateBooking, fullPhone } = await import("./whatsapp.ts");
  const ok = {
    name: "Amel",
    code: "+213",
    phoneLocal: "0555 12 34 56",
    treatment: "blanchiment",
    date: "2026-07-12",
    slot: "morning" as const,
    abroad: false,
    country: "",
    arrival: "",
    departure: "",
    message: "",
  };
  assert.deepEqual(validateBooking(ok, "2026-07-01"), []);
  assert.equal(fullPhone(ok), "+213 555 12 34 56");
  assert.deepEqual(
    validateBooking(
      { ...ok, name: " ", phoneLocal: "12a", date: "2026-06-30" },
      "2026-07-01",
    ),
    ["name", "phoneLocal", "date"],
  );
  // diaspora fields only required when "abroad" is checked; departure must follow arrival
  assert.deepEqual(
    validateBooking(
      { ...ok, abroad: true, arrival: "2026-08-05", departure: "2026-07-10" },
      "2026-07-01",
    ),
    ["country", "departure"],
  );
});

test("count-up parses and rebuilds the trust-bar figures exactly", async () => {
  const { parseCount, formatCount } = await import("./count.ts");
  for (const s of [
    "12 ans",
    "8 000+",
    "8 000+",
    "4,9/5",
    "+8000",
    "4.9/5",
    "12 سنة",
  ]) {
    const p = parseCount(s)!;
    assert.equal(formatCount(p, p.value), s, s);
  }
  assert.equal(parseCount("8 000+")!.value, 8000);
  assert.equal(parseCount("4,9/5")!.value, 4.9);
  assert.equal(formatCount(parseCount("8 000+")!, 1234.4), "1 234+");
  assert.equal(parseCount("FR · AR · EN"), null);
});
