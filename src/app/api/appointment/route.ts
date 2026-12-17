/**
 * Stub used when clinic.booking.provider === "form".
 * shortcut: only logs a non-identifying summary; plug an e-mail service (e.g. Resend) here for a real clinic.
 */
export async function POST(req: Request) {
  const data = await req.json().catch(() => null);
  const valid =
    data &&
    typeof data.name === "string" &&
    typeof data.phone === "string" &&
    typeof data.treatment === "string" &&
    typeof data.date === "string";
  if (!valid) return Response.json({ ok: false }, { status: 400 });

  // No name, phone or message in logs: patient data must not be stored.
  console.log("[appointment request]", {
    treatment: data.treatment,
    date: data.date,
    slot: data.slot,
    abroad: Boolean(data.abroad),
    locale: data.locale,
  });
  return Response.json({ ok: true });
}
