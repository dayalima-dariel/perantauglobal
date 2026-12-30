import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { Sectors } from "@/components/sections/Sectors";
import { MarketRoute } from "@/components/sections/MarketRoute";
import { Credentials } from "@/components/sections/Credentials";
import { JapanEnquiry } from "./JapanEnquiry";
import { japanEnquiryCopy } from "./japan-enquiry-copy";
import { Footer } from "@/components/sections/Footer";
import { StickyCta } from "@/components/StickyCta";
import type { JapanLocale } from "@/lib/japan-locales";
import styles from "./japan-market.module.css";

export function JapanMarketPage({ locale }: { locale: JapanLocale }) {
  const copy = japanEnquiryCopy[locale];
  const preview = process.env.VERCEL_ENV !== "production";
  const email = process.env.JAPAN_INQUIRY_EMAIL?.trim();
  return (
    <div className={`gcc-page market-japan ${styles.page}`} lang={locale}>
      <Nav market="japan" initialLocale={locale} lightBackground />
      <main>
        <Hero market="japan" locale={locale} />
        <aside className={styles.candidate}>
          <span>{copy.candidate}</span>
          <a href="https://www.perantauglobal.com/" target="_blank" rel="noopener noreferrer">{copy.candidateAction}</a>
        </aside>
        <div className={styles.employerActions}>
          <a href="#guarantee-details">{copy.guaranteeLink}</a>
        </div>
        <MarketRoute market="japan" locale={locale} />
        <Sectors market="japan" locale={locale} />
        <Credentials market="japan" locale={locale} />
        <section id="guarantee-details" className={styles.guarantee} aria-labelledby="japan-guarantee-title">
          <h2 id="japan-guarantee-title">{copy.guaranteeTitle}</h2>
          <p>{copy.guaranteeIntro}</p>
          {preview && <p className={styles.reviewNote}>{copy.guaranteeReview}</p>}
          <dl>
            {copy.guaranteeItems.map(([title, detail]) => (
              <div key={title}><dt>{title}</dt><dd>{detail}</dd></div>
            ))}
          </dl>
        </section>
        <JapanEnquiry locale={locale} preview={preview} email={email} />
      </main>
      <Footer market="japan" locale={locale} />
      <StickyCta japanLocale={locale} formOnly />
    </div>
  );
}

