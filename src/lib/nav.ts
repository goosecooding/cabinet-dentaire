import { clinic } from "@/config/clinic";

const { features } = clinic;

/** Main navigation; pages switched off in clinic.features disappear everywhere. */
export const navLinks = [
  { href: "/soins", key: "treatments", on: true },
  { href: "/equipe", key: "team", on: true },
  { href: "/patients-etranger", key: "diaspora", on: features.diasporaPage },
  { href: "/avant-apres", key: "beforeAfter", on: features.beforeAfter },
  { href: "/tarifs", key: "prices", on: features.showPrices },
  { href: "/faq", key: "faq", on: true },
  { href: "/contact", key: "contact", on: true },
].filter((l) => l.on);

export const legalLinks = [
  { href: "/mentions-legales", key: "legal" },
  { href: "/confidentialite", key: "privacy" },
];
