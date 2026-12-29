/**
 * Two languages, one set of components. English is the main site ("/") and
 * Arabic lives at "/ar/". English text is written in the components and is the
 * key into ar.ts; anything missing there falls back to English.
 */
import { ar, months } from "./ar";

const base = import.meta.env.BASE_URL;

export const isArabic = window.location.pathname.startsWith(`${base}ar`);
export const otherLanguage = isArabic
  ? { label: "English", href: base, lang: "en" }
  : { label: "العربية", href: `${base}ar/`, lang: "ar" };

const month = Object.keys(months).join("|");
const monthName = new RegExp(`\\b(${month})\\b`, "g");
const dayRange = new RegExp(`\\b(${month}) (\\d+) ?([–-]) ?(\\d+)\\b`, "g");
const singleDay = new RegExp(`\\b(${month}) (\\d{1,2})\\b`, "g");

/** Figures and dates: "$4,780.45 spend", "SAR 3.17", "Dec 15 – 29, 2026". */
function translateFigures(text: string): string {
  return text
    .replace(/^(.+) total account spend$/, "إجمالي إنفاق الحساب $1")
    .replace(/^(.+) campaign spend$/, "إنفاق الحملات $1")
    .replace(/^(.+) Meta spend$/, "إنفاق ميتا $1")
    .replace(/^(.+) TikTok spend$/, "إنفاق تيك توك $1")
    .replace(/^(\S+) reach · (.+) spend$/, "وصول $1 · إنفاق $2")
    .replace(/^(.+) spend$/, "إنفاق $1")
    .replace(/^(\S+) reach$/, "وصول $1")
    .replace(/^(\S+) impressions$/, "$1 ظهور")
    .replace(/^(.+) average cost per conversation$/, "متوسط تكلفة المحادثة $1")
    .replace(/^(.+) average per follow$/, "متوسط تكلفة المتابع $1")
    .replace(/\b([23]|10|[4-9]) (C|c)ampaigns\b/g, "$1 حملات")
    .replace(/\b(\d+) (C|c)ampaigns\b/g, "$1 حملة")
    .replace(/Meta Ads Manager/g, "مدير إعلانات ميتا")
    .replace(/TikTok Ads Manager/g, "مدير إعلانات تيك توك")
    .replace(/, through /g, "، حتى ")
    .replace(/(SAR|Riyal) ([\d.,]+)/g, "$2 ريال")
    .replace(/([\d.,KM+]+) SAR/g, "$1 ريال")
    .replace(/EGP ([\d.,]+)/g, "$1 جنيه")
    .replace(/Meta:/g, "ميتا:")
    .replace(/TikTok:/g, "تيك توك:")
    .replace(/Instagram:/g, "انستجرام:")
    .replace(/account total through /g, "إجمالي الحساب حتى ")
    .replace(dayRange, "$2 $3 $4 $1")
    .replace(singleDay, "$2 $1")
    .replace(/, (?=\d{4}\b)/g, " ")
    .replace(monthName, name => months[name]);
}

export function t(text: string): string {
  if (!isArabic) return text;
  return ar[text] ?? translateFigures(text);
}

const textKeys = new Set([
  "name",
  "category",
  "scope",
  "platforms",
  "period",
  "summary",
  "label",
  "sublabel",
  "sub",
  "value",
  "title",
  "description",
  "role",
  "company",
  "institution",
  "degree",
  "faculty",
  "details",
  "evidenceLabels",
]);

/** Translates every visible text field inside a data list. */
export function localize<T>(data: T): T {
  if (!isArabic) return data;
  const walk = (value: unknown, translate: boolean): unknown => {
    if (typeof value === "string") return translate ? t(value) : value;
    if (Array.isArray(value)) return value.map(item => walk(item, translate));
    // Icons are component objects, not data.
    if (
      value &&
      typeof value === "object" &&
      Object.getPrototypeOf(value) === Object.prototype &&
      !("$$typeof" in value)
    ) {
      return Object.fromEntries(
        Object.entries(value).map(([key, item]) => [
          key,
          walk(item, textKeys.has(key)),
        ])
      );
    }
    return value;
  };
  return walk(data, false) as T;
}
