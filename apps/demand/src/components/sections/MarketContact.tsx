import { getJapanLiveCopy } from "@/lib/japan-live-copy";
import type { JapanLocale } from "@/lib/japan-locales";
import { CorporateCtaBanner } from "@/components/corporate/CorporateCtaBanner";

type Market = "gcc" | "europe" | "japan";

const MARKET_CONTACT = {
  gcc: {
    label: "SAUDI ARABIA & GCC",
    title: "Tell us who you need to hire for Saudi Arabia or the GCC.",
    description: "Share the occupation, sector, number of hires, and target start date. Include the visa-slot status if you know it.",
    message: "Hello Daya Talenta Global, I would like to discuss a Saudi Arabia & GCC workforce requirement.\n\nOccupation / role:\nSector:\nNumber of hires:\nTarget start date:\nCurrent visa-slot status (if known):",
  },
  europe: {
    label: "EUROPE",
    title: "Tell us who you need to hire for Europe.",
    description: "Share the destination country, roles, number of hires, and target start date.",
    message: "Hello Daya Talenta Global, I would like to discuss an Indonesian talent requirement for Europe.",
  },
  japan: {
    label: "JAPAN",
    title: "Tell us who you need to hire for Japan.",
    description: "Share the roles, language requirements, number of hires, and target start date.",
    message: "Hello Daya Talenta Global, I would like to discuss an Indonesian talent requirement for Japan.",
  },
} as const;

export function MarketContact({ market = "gcc", locale }: { market?: Market; locale?: JapanLocale }) {
  const translated = market === "japan" ? getJapanLiveCopy(locale)?.contact : undefined;
  const content = translated ?? MARKET_CONTACT[market];
  const href = `https://wa.me/6285110555561?text=${encodeURIComponent(content.message)}`;

  return <CorporateCtaBanner id="contact" label={content.label} title={content.title} description={content.description} href={href} cta={translated?.cta ?? "Contact DTG on WhatsApp"} />;
}
