import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { Sectors } from "@/components/sections/Sectors";
import { MarketRoute } from "@/components/sections/MarketRoute";
import { Credentials } from "@/components/sections/Credentials";
import { MarketContact } from "@/components/sections/MarketContact";
import { Footer } from "@/components/sections/Footer";
import { StickyCta } from "@/components/StickyCta";
import type { JapanLocale } from "@/lib/japan-locales";
import styles from "./japan-market.module.css";

export function JapanMarketPage({ locale }: { locale: JapanLocale }) {
  return (
    <div className={`gcc-page market-japan ${styles.page}`} lang={locale}>
      <Nav market="japan" initialLocale={locale} />
      <main>
        <Hero market="japan" locale={locale} />
        <MarketRoute market="japan" locale={locale} />
        <Sectors market="japan" locale={locale} />
        <Credentials market="japan" locale={locale} />
        <MarketContact market="japan" locale={locale} />
      </main>
      <Footer market="japan" locale={locale} />
      <StickyCta japanLocale={locale} />
    </div>
  );
}

