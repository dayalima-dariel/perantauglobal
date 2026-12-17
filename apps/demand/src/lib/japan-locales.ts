import { LOCALE_LABELS } from "@/lib/locales";

export const JAPAN_LOCALES = ["en", "id", "ja"] as const;
export type JapanLocale = (typeof JAPAN_LOCALES)[number];

export function isJapanLocale(value: string | undefined): value is JapanLocale {
  return value === "en" || value === "id" || value === "ja";
}

export function isJapanMarketPath(pathname: string) {
  return /^\/(?:en|id|ja)\/japan\/?$/.test(pathname);
}

export const JAPAN_LABELS = {
  en: LOCALE_LABELS.en,
  id: LOCALE_LABELS.id,
  ja: { name: "日本語", native: "日本語", flag: "/images/flag-jp.svg" },
};
