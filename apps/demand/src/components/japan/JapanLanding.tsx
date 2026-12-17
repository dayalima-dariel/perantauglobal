import type { Metadata } from "next";
import Image from "next/image";
import { LanguageSwitch } from "@/components/corporate/LanguageSwitch";
import { Contact } from "@/components/sections/Contact";
import { japanCopy } from "@/lib/japan-copy";
import { JAPAN_LOCALES, type JapanLocale } from "@/lib/japan-locales";
import styles from "./japan.module.css";

const labels = {
  en: { market: "Japan", home: "DTG home", navigation: "Japan page navigation", privacy: "Privacy Policy", image: "Indonesian professionals in Japan" },
  id: { market: "Jepang", home: "Beranda DTG", navigation: "Navigasi halaman Jepang", privacy: "Kebijakan Privasi", image: "Profesional Indonesia di Jepang" },
  ja: { market: "日本", home: "DTGトップ（英語）", navigation: "ページ内ナビゲーション", privacy: "プライバシーポリシー（英語）", image: "日本で働くインドネシア人材のイメージ" },
};

export function japanMetadata(locale: JapanLocale): Metadata {
  const { headline, intro } = japanCopy[locale];
  const url = `/${locale}/japan`;
  return {
    title: headline,
    description: intro,
    alternates: {
      canonical: url,
      languages: { ...Object.fromEntries(JAPAN_LOCALES.map((language) => [language, `/${language}/japan`])), "x-default": "/en/japan" },
    },
    openGraph: {
      type: "website",
      title: headline,
      description: intro,
      url,
      locale: { id: "id_ID", en: "en_US", ja: "ja_JP" }[locale],
      images: ["/images/japan-market-indonesian-day-v5.png"],
    },
  };
}

export function JapanLanding({ locale }: { locale: JapanLocale }) {
  const copy = japanCopy[locale];
  const label = labels[locale];
  const siteLocale = locale === "id" ? "id" : "en";

  return (
    <div className={`corp ${styles.page}`} lang={locale}>
      <nav className={`corp-nav ${styles.nav}`} aria-label={label.navigation}>
        <a href={`/${siteLocale}`} aria-label={label.home} className={styles.brand}>
          <Image src="/images/logo-dtg-navbar.webp" alt="Daya Talenta Global" width={132} height={53} priority />
        </a>
        <div className={styles.navActions}>
          <LanguageSwitch />
          <a className={`corp-button ${styles.navCta}`} href="#contact">{copy.primary}</a>
        </div>
      </nav>

      <main>
        <section id="top" className={styles.hero}>
          <Image src="/images/japan-market-indonesian-day-v5.png" alt={label.image} fill priority sizes="100vw" className={styles.heroImage} />
          <div className={styles.heroContent}>
            <p className={styles.market}>{label.market}</p>
            <h1>{copy.headline}</h1>
            <p className={styles.lede}>{copy.intro}</p>
            <div className={styles.actions}>
              <a className="corp-button" href="#contact">{copy.primary}</a>
              <a className={`corp-button ${styles.secondary}`} href="#process">{copy.secondary}</a>
            </div>
          </div>
        </section>

        <section id="sectors" className={styles.section}>
          <h2>{copy.sectorsTitle}</h2>
          <div className={styles.grid}>
            {copy.sectors.map(([title, body]) => (
              <article className={styles.card} key={title}><h3>{title}</h3><p>{body}</p></article>
            ))}
          </div>
        </section>

        <section className={styles.readiness}>
          <div className={styles.section}><h2>{copy.readinessTitle}</h2><p>{copy.readiness}</p></div>
        </section>

        <section id="process" className={styles.section}>
          <h2>{copy.processTitle}</h2>
          <ol className={styles.steps}>
            {[...copy.process, [copy.supportTitle, copy.support]].map(([title, body]) => (
              <li className={styles.card} key={title}><h3>{title}</h3><p>{body}</p></li>
            ))}
          </ol>
        </section>

        <section id="faq" className={styles.faq}>
          <div className={styles.section}>
            <h2>{copy.faqTitle}</h2>
            {copy.faqs.map(([question, answer]) => (
              <details key={question}><summary>{question}</summary><p>{answer}</p></details>
            ))}
          </div>
        </section>

        <Contact japanLocale={locale} />
      </main>

      <footer className={styles.footer}>
        <span>© 2026 PT Daya Talenta Global</span>
        <a href={`/${siteLocale}/privacy`}>{label.privacy}</a>
      </footer>
    </div>
  );
}
