/**
 * Count-up support for figures stored as display strings in the message files
 * ("8 000+", "4,9/5", "+8000", "12 ans"). Keeps the prefix/suffix and the
 * original separators so the final frame is exactly the original text.
 */
export type CountParts = {
  prefix: string;
  value: number;
  decimals: number;
  decimalSep: string;
  thousandsSep: string;
  suffix: string;
};

export function parseCount(text: string): CountParts | null {
  const m = text.match(/\d[\d\s.,]*/);
  if (!m || m.index === undefined) return null;
  const raw = m[0].replace(/[\s.,]+$/, ""); // "12 " → "12"
  const dec = raw.match(/[.,](\d{1,2})$/); // a 1–2 digit tail is a decimal part
  const decimalSep = dec ? raw[raw.length - dec[0].length] : ".";
  const intPart = dec ? raw.slice(0, -dec[0].length) : raw;
  const thousandsSep = intPart.match(/\D/)?.[0] ?? "";
  const value = Number(intPart.replace(/\D/g, "") + (dec ? "." + dec[1] : ""));
  return {
    prefix: text.slice(0, m.index),
    value,
    decimals: dec ? dec[1].length : 0,
    decimalSep,
    thousandsSep,
    suffix: text.slice(m.index + raw.length),
  };
}

export function formatCount(p: CountParts, v: number): string {
  const [int, frac] = v.toFixed(p.decimals).split(".");
  const grouped = p.thousandsSep
    ? int.replace(/\B(?=(\d{3})+(?!\d))/g, p.thousandsSep)
    : int;
  return p.prefix + grouped + (frac ? p.decimalSep + frac : "") + p.suffix;
}
