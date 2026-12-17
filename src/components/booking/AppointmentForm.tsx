"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  CalendarDays,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  Pencil,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { clinic } from "@/config/clinic";
import {
  buildBookingMessage,
  fullPhone,
  validateBooking,
  waLink,
  type BookingField,
  type BookingForm,
} from "@/lib/whatsapp";
import { buttonClass } from "@/components/ui/Button";

const countryCodes = [
  "+213",
  "+33",
  "+32",
  "+41",
  "+1",
  "+44",
  "+49",
  "+34",
  "+39",
  "+216",
  "+212",
  "+971",
];

const empty: BookingForm = {
  name: "",
  code: "+213",
  phoneLocal: "",
  treatment: "",
  date: "",
  slot: "",
  abroad: false,
  country: "",
  arrival: "",
  departure: "",
  message: "",
};

const input =
  "block min-h-12 w-full rounded-xl border border-ink/20 bg-white px-4 py-2.5 text-base text-ink placeholder:text-ink/50 aria-[invalid=true]:border-rose-700";

const todayInClinicTz = () =>
  new Date().toLocaleDateString("en-CA", { timeZone: clinic.timeZone });

type Step = "form" | "review" | "sending" | "done" | "error";

export function AppointmentForm({
  treatments,
  defaultAbroad = false,
}: {
  treatments: { slug: string; name: string }[];
  defaultAbroad?: boolean;
}) {
  const t = useTranslations("booking");
  const locale = useLocale();
  const provider = clinic.booking.provider;
  const [values, setValues] = useState<BookingForm>({
    ...empty,
    abroad: defaultAbroad,
  });
  const [errors, setErrors] = useState<BookingField[]>([]);
  const [tried, setTried] = useState(false);
  const [step, setStep] = useState<Step>("form");

  // Pre-select from the URL (?soin=<slug>&etranger=1). Read after hydration so the page stays static.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const soin = q.get("soin");
    const known = soin && treatments.some((tr) => tr.slug === soin);
    if (known || q.get("etranger") === "1") {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from the URL
      setValues((v) => ({
        ...v,
        treatment: known ? soin : v.treatment,
        abroad: v.abroad || q.get("etranger") === "1",
      }));
    }
  }, [treatments]);

  if (provider === "doctolib" && clinic.doctolibUrl) {
    return (
      <div className="shadow-soft rounded-2xl bg-white p-6 sm:p-8">
        <h2 className="text-ink text-xl font-bold">{t("doctolib.title")}</h2>
        <p className="text-muted mt-2">{t("doctolib.text")}</p>
        <a
          href={clinic.doctolibUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClass("primary", "mt-6")}
        >
          <CalendarDays aria-hidden className="size-5" />
          {t("doctolib.cta")}
          <ExternalLink aria-hidden className="size-4" />
        </a>
      </div>
    );
  }

  const treatmentName = (slug: string) =>
    slug === "consultation"
      ? t("fields.consultation")
      : (treatments.find((tr) => tr.slug === slug)?.name ?? slug);

  const message = buildBookingMessage(
    {
      ...values,
      phone: fullPhone(values),
      treatment: treatmentName(values.treatment),
      slot: values.slot || "morning",
    },
    (key, v) => t(`wa.${key}`, v),
  );

  const set = <K extends BookingField>(key: K, value: BookingForm[K]) => {
    const next = { ...values, [key]: value };
    setValues(next);
    if (tried) setErrors(validateBooking(next, todayInClinicTz()));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const bad = validateBooking(values, todayInClinicTz());
    setTried(true);
    setErrors(bad);
    if (bad.length) {
      document.getElementById(`f-${bad[0]}`)?.focus();
      return;
    }
    setStep("review");
  };

  const send = async () => {
    if (provider === "whatsapp") {
      window.open(
        waLink(clinic.contact.whatsapp, message),
        "_blank",
        "noopener",
      );
      setStep("done");
      return;
    }
    setStep("sending");
    try {
      const res = await fetch("/api/appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, phone: fullPhone(values), locale }),
      });
      setStep(res.ok ? "done" : "error");
    } catch {
      setStep("error");
    }
  };

  /* ---------- after sending ---------- */
  if (step === "done") {
    const wa = provider === "whatsapp";
    return (
      <div
        role="status"
        className="step-in shadow-soft rounded-2xl bg-white p-6 text-center sm:p-8"
      >
        <CheckCircle2
          aria-hidden
          className="pop-in mx-auto size-12 text-emerald-600"
        />
        <h2 className="text-ink mt-4 text-xl font-bold">
          {wa ? t("done.whatsappTitle") : t("done.formTitle")}
        </h2>
        <p className="text-muted mt-2">
          {wa ? t("done.whatsappText") : t("done.formText")}
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          {wa && (
            <a
              href={waLink(clinic.contact.whatsapp, message)}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass("whatsapp")}
            >
              <MessageCircle aria-hidden className="size-5" />
              {t("done.reopen")}
            </a>
          )}
          <button
            type="button"
            onClick={() => {
              setValues({ ...empty, abroad: defaultAbroad });
              setTried(false);
              setStep("form");
            }}
            className={buttonClass("secondary")}
          >
            {t("done.new")}
          </button>
        </div>
      </div>
    );
  }

  /* ---------- review ---------- */
  if (step !== "form") {
    return (
      <div className="step-in shadow-soft rounded-2xl bg-white p-6 sm:p-8">
        <h2 className="text-ink text-xl font-bold">{t("review.title")}</h2>
        <p className="text-muted mt-1">{t("review.text")}</p>
        <pre className="bg-primary-soft text-ink mt-5 rounded-xl p-4 font-sans text-base whitespace-pre-wrap">
          {message}
        </pre>
        {step === "error" && (
          <p role="alert" className="mt-4 font-medium text-rose-700">
            {t("done.error")}
          </p>
        )}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={send}
            disabled={step === "sending"}
            className={buttonClass(
              provider === "whatsapp" ? "whatsapp" : "primary",
              "disabled:opacity-60",
            )}
          >
            {provider === "whatsapp" && (
              <MessageCircle aria-hidden className="size-5" />
            )}
            {provider === "whatsapp"
              ? t("review.sendWhatsapp")
              : step === "sending"
                ? t("review.sending")
                : t("review.send")}
          </button>
          <button
            type="button"
            onClick={() => setStep("form")}
            className={buttonClass("secondary")}
          >
            <Pencil aria-hidden className="size-4" />
            {t("review.edit")}
          </button>
        </div>
        <p className="text-muted mt-4 text-sm">{t("note")}</p>
      </div>
    );
  }

  /* ---------- form ---------- */
  const err = (f: BookingField) => errors.includes(f);
  const errorKey = (f: BookingField) => (f === "phoneLocal" ? "phone" : f);
  const a11y = (f: BookingField) => ({
    id: `f-${f}`,
    "aria-invalid": err(f),
    "aria-describedby": err(f) ? `f-${f}-error` : undefined,
    "aria-required": true,
  });

  return (
    <form
      noValidate
      onSubmit={submit}
      className="step-in shadow-soft space-y-5 rounded-2xl bg-white p-6 sm:p-8"
    >
      <p className="text-muted text-sm">{t("required")}</p>

      <div role="alert" className="empty:hidden">
        {tried && errors.length > 0 && (
          <p className="rounded-xl bg-rose-50 p-3 font-medium text-rose-800">
            {t("errors.summary", { count: errors.length })}
          </p>
        )}
      </div>

      <Field
        field="name"
        label={t("fields.name")}
        error={err("name") && t("errors.name")}
      >
        <input
          {...a11y("name")}
          className={input}
          autoComplete="name"
          value={values.name}
          onChange={(e) => set("name", e.target.value)}
        />
      </Field>

      <Field
        field="phoneLocal"
        label={t("fields.phone")}
        error={err("phoneLocal") && t(`errors.${errorKey("phoneLocal")}`)}
      >
        <div dir="ltr" className="flex gap-2">
          <select
            aria-label={t("fields.countryCode")}
            className={`${input} w-28! shrink-0`}
            value={values.code}
            onChange={(e) => set("code", e.target.value)}
          >
            {countryCodes.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <input
            {...a11y("phoneLocal")}
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            placeholder="0555 12 34 56"
            className={input}
            value={values.phoneLocal}
            onChange={(e) => set("phoneLocal", e.target.value)}
          />
        </div>
      </Field>

      <Field
        field="treatment"
        label={t("fields.treatment")}
        error={err("treatment") && t("errors.treatment")}
      >
        <select
          {...a11y("treatment")}
          className={input}
          value={values.treatment}
          onChange={(e) => set("treatment", e.target.value)}
        >
          <option value="">{t("fields.treatmentPlaceholder")}</option>
          <option value="consultation">{t("fields.consultation")}</option>
          {treatments.map((tr) => (
            <option key={tr.slug} value={tr.slug}>
              {tr.name}
            </option>
          ))}
        </select>
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          field="date"
          label={t("fields.date")}
          error={err("date") && t("errors.date")}
        >
          <input
            {...a11y("date")}
            type="date"
            min={todayInClinicTz()}
            className={input}
            value={values.date}
            onChange={(e) => set("date", e.target.value)}
          />
        </Field>

        <fieldset aria-describedby={err("slot") ? "f-slot-error" : undefined}>
          <legend className="text-ink mb-1.5 font-semibold">
            {t("fields.slot")}{" "}
            <span aria-hidden className="text-rose-700">
              *
            </span>
          </legend>
          <div className="grid grid-cols-2 gap-2">
            {(["morning", "afternoon"] as const).map((s, i) => (
              <label
                key={s}
                className="border-ink/20 has-checked:border-primary has-checked:bg-primary-soft has-checked:text-primary has-focus-visible:outline-primary flex min-h-12 cursor-pointer items-center justify-center rounded-xl border px-2 text-center text-sm font-medium has-focus-visible:outline-3"
              >
                <input
                  type="radio"
                  name="slot"
                  id={i === 0 ? "f-slot" : undefined}
                  value={s}
                  checked={values.slot === s}
                  onChange={() => set("slot", s)}
                  className="sr-only"
                />
                {t(`fields.${s}`)}
              </label>
            ))}
          </div>
          {err("slot") && (
            <ErrorText field="slot">{t("errors.slot")}</ErrorText>
          )}
        </fieldset>
      </div>

      <label className="bg-accent-soft text-ink flex cursor-pointer items-center gap-3 rounded-xl p-4 font-semibold">
        <input
          type="checkbox"
          checked={values.abroad}
          onChange={(e) => set("abroad", e.target.checked)}
          className="accent-primary size-5"
        />
        {t("fields.abroad")}
      </label>

      {values.abroad && (
        <div className="step-in grid gap-5 sm:grid-cols-3">
          <Field
            field="country"
            label={t("fields.country")}
            error={err("country") && t("errors.country")}
          >
            <input
              {...a11y("country")}
              autoComplete="country-name"
              className={input}
              value={values.country}
              onChange={(e) => set("country", e.target.value)}
            />
          </Field>
          <Field
            field="arrival"
            label={t("fields.arrival")}
            error={err("arrival") && t("errors.arrival")}
          >
            <input
              {...a11y("arrival")}
              type="date"
              className={input}
              value={values.arrival}
              onChange={(e) => set("arrival", e.target.value)}
            />
          </Field>
          <Field
            field="departure"
            label={t("fields.departure")}
            error={err("departure") && t("errors.departure")}
          >
            <input
              {...a11y("departure")}
              type="date"
              min={values.arrival || undefined}
              className={input}
              value={values.departure}
              onChange={(e) => set("departure", e.target.value)}
            />
          </Field>
        </div>
      )}

      <div>
        <label
          htmlFor="f-message"
          className="text-ink mb-1.5 block font-semibold"
        >
          {t("fields.message")}
        </label>
        <textarea
          id="f-message"
          rows={4}
          placeholder={t("fields.messagePlaceholder")}
          className={input}
          value={values.message}
          onChange={(e) => set("message", e.target.value)}
        />
      </div>

      <button
        type="submit"
        className={buttonClass("primary", "w-full sm:w-auto")}
      >
        {t("submit")}
      </button>
      <p className="text-muted text-sm">{t("note")}</p>
    </form>
  );
}

function ErrorText({
  field,
  children,
}: {
  field: BookingField;
  children: ReactNode;
}) {
  return (
    <p
      id={`f-${field}-error`}
      className="mt-1.5 text-sm font-medium text-rose-700"
    >
      {children}
    </p>
  );
}

function Field({
  field,
  label,
  error,
  children,
}: {
  field: BookingField;
  label: string;
  error: string | false;
  children: ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={`f-${field}`}
        className="text-ink mb-1.5 block font-semibold"
      >
        {label}{" "}
        <span aria-hidden className="text-rose-700">
          *
        </span>
      </label>
      {children}
      {error && <ErrorText field={field}>{error}</ErrorText>}
    </div>
  );
}
