import type { Metadata } from "next";
import Image from "next/image";
import { FeatureIcon } from "@/components/corporate/FeatureIcon";
import { Nav } from "@/components/sections/Nav";
import { CREDENTIALS } from "@/lib/site-config";
import { Contact } from "@/components/sections/Contact";
import { japanCopy } from "@/lib/japan-copy";
import { JAPAN_LOCALES, type JapanLocale } from "@/lib/japan-locales";
import styles from "./japan.module.css";

const labels = {
  "en": {
    "market": "Japan",
    "privacy": "Privacy Policy",
    "image": "Illustration of Indonesian professionals in Japan",
    "why": "Why DTG",
    "sectors": "Sectors",
    "sectorIntro": "Start with the work your new hires will do and the skills your team needs on site.",
    "sectorAction": "Discuss this sector",
    "process": "Recruitment process",
    "processIntro": "We agree on the selection criteria, review candidates and discuss preparation for arrival.",
    "support": "Arrival and aftercare",
    "credentials": "Credentials",
    "credentialTitle": "Know who you are working with",
    "license": "Licensed Indonesian P3MI",
    "group": "Part of Dayalima Group",
    "faq": "Employer questions",
    "trust": [
      [
        "Role and workplace",
        "Hiring requirements"
      ],
      [
        "Language and skills",
        "Readiness before interviews"
      ],
      [
        "Roles and responsibilities",
        "Agreed for each project"
      ]
    ]
  },
  "id": {
    "market": "Jepang",
    "privacy": "Kebijakan Privasi",
    "image": "Ilustrasi profesional Indonesia di Jepang",
    "why": "Mengapa DTG",
    "sectors": "Sektor",
    "sectorIntro": "Mulai dari tugas sehari-hari dan keterampilan yang dibutuhkan di tempat kerja.",
    "sectorAction": "Diskusikan kebutuhan sektor ini",
    "process": "Jalur rekrutmen",
    "processIntro": "Kita menyepakati kriteria seleksi, meninjau kandidat, dan membahas persiapan kedatangan.",
    "support": "Kedatangan dan dukungan",
    "credentials": "Kredensial",
    "credentialTitle": "Kenali pihak yang mendampingi perekrutan Anda",
    "license": "P3MI berlisensi di Indonesia",
    "group": "Bagian dari Dayalima Group",
    "faq": "Pertanyaan employer",
    "trust": [
      [
        "Posisi dan tempat kerja",
        "Kebutuhan rekrutmen"
      ],
      [
        "Bahasa dan keterampilan",
        "Kesiapan sebelum wawancara"
      ],
      [
        "Pembagian peran",
        "Disepakati per proyek"
      ]
    ]
  },
  "ja": {
    "market": "日本",
    "privacy": "プライバシーポリシー（英語）",
    "image": "日本で働くインドネシア人材のイメージ",
    "why": "DTGの選考支援",
    "sectors": "対応分野",
    "sectorIntro": "実際の業務内容と現場で必要な技能をもとに、募集要件を整理します。",
    "sectorAction": "この分野の採用について相談する",
    "process": "採用プロセス",
    "processIntro": "選考基準の確認から候補者の面接、来日前の準備まで、順を追ってご相談いただけます。",
    "support": "来日と入社後の支援",
    "credentials": "会社情報",
    "credentialTitle": "採用を支援するDaya Talenta Globalについて",
    "license": "インドネシア政府認可の海外人材送り出し機関（P3MI）",
    "group": "Dayalima Groupの一員",
    "faq": "企業からのご質問",
    "trust": [
      [
        "職種と職場",
        "募集要件の確認"
      ],
      [
        "日本語力と技能",
        "面接前の確認"
      ],
      [
        "担当と役割",
        "案件ごとに確認"
      ]
    ]
  }
};

const sectorAssets = [
  { image: "/images/sector-manufacturing-v2.png", icon: "briefcase" },
  { image: "/images/sector-healthcare.jpg", icon: "heart" },
] as const;

function SectionLabel({ children }: { children: string }) {
  return <div className="gcc-ar-label"><span aria-hidden="true" />{children}</div>;
}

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
    <div className={`gcc-page gcc-ar-page market-japan ${styles.page}`} lang={locale}>
      <Nav market="japan" initialLocale={locale} />
      <main>
        <header id="top" className="gcc-ar-hero">
          <Image src="/images/japan-market-indonesian-day-v5.png" alt={label.image} fill priority sizes="100vw" className={styles.heroImage} />
          <div className={`gcc-ar-hero-overlay ${styles.heroOverlay}`} />
          <div className="gcc-ar-shell gcc-ar-hero-content">
            <p className="gcc-ar-kicker">Daya Talenta Global · {label.market}</p>
            <h1>{copy.headline}</h1>
            <p className="gcc-ar-lede">{copy.intro}</p>
            <div className="gcc-ar-actions">
              <a className="gcc-ar-primary" href="#contact">{copy.primary}</a>
              <a className="gcc-ar-secondary" href="#process">{copy.secondary}</a>
            </div>
          </div>
        </header>

        <section className={`gcc-ar-trust ${styles.trust}`} aria-label={label.credentials}>
          <div className="gcc-ar-shell gcc-ar-trust-grid">
            <div><b>{label.license}</b><small>{CREDENTIALS.p3miLicenseNo}</small></div>
            {label.trust.map(([title, detail]) => <div key={title}><b>{title}</b><small>{detail}</small></div>)}
          </div>
        </section>

        <section id="why" className="gcc-ar-section gcc-ar-paper">
          <div className="gcc-ar-shell gcc-ar-two-column">
            <div><SectionLabel>{label.why}</SectionLabel><h2>{copy.readinessTitle}</h2></div>
            <div className="gcc-ar-copy"><p>{copy.readiness}</p></div>
          </div>
        </section>

        <section id="sectors" className="gcc-ar-section gcc-ar-offwhite">
          <div className="gcc-ar-shell">
            <SectionLabel>{label.sectors}</SectionLabel>
            <div className="gcc-ar-section-intro"><h2>{copy.sectorsTitle}</h2><p>{label.sectorIntro}</p></div>
            <div className="gcc-ar-sector-grid">
              {copy.sectors.map(([title, body], index) => {
                const asset = sectorAssets[index];
                return (
                  <article className="gcc-ar-sector-card" key={title}>
                    <div className="gcc-ar-image"><Image src={asset.image} alt="" fill sizes="(max-width: 800px) 100vw, 50vw" className={styles.sectorImage} /></div>
                    <div className="gcc-ar-card-body">
                      <FeatureIcon name={asset.icon} />
                      <h3>{title}</h3>
                      <p>{body}</p>
                      <a className={styles.sectorAction} href="#contact">{label.sectorAction}</a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="process" className="gcc-ar-section gcc-ar-paper">
          <div className="gcc-ar-shell">
            <SectionLabel>{label.process}</SectionLabel>
            <div className="gcc-ar-section-intro"><h2>{copy.processTitle}</h2><p>{label.processIntro}</p></div>
            <ol className="gcc-ar-process">
              {copy.process.map(([title, body], index) => (
                <li key={title}><b aria-hidden="true">{String(index + 1).padStart(2, "0")}</b><div><h3>{title}</h3><p>{body}</p></div></li>
              ))}
            </ol>
          </div>
        </section>

        <section className={`gcc-ar-section gcc-ar-guarantee ${styles.support}`} aria-labelledby="japan-support">
          <div className="gcc-ar-shell gcc-ar-guarantee-card">
            <SectionLabel>{label.support}</SectionLabel>
            <h2 id="japan-support">{copy.supportTitle}</h2>
            <p>{copy.support}</p>
          </div>
        </section>

        <section id="credentials" className="gcc-ar-section gcc-ar-offwhite">
          <div className="gcc-ar-shell">
            <SectionLabel>{label.credentials}</SectionLabel><h2>{label.credentialTitle}</h2>
            <div className={`gcc-ar-credentials ${styles.credentials}`}>
              <div><small>{label.license}</small><b>{CREDENTIALS.p3miLicenseNo}</b></div>
              <div><small>{label.group}</small><b>Daya Talenta Global</b></div>
            </div>
          </div>
        </section>

        <section id="faq" className="gcc-ar-section gcc-ar-paper">
          <div className="gcc-ar-shell gcc-ar-faq-layout">
            <div><SectionLabel>{label.faq}</SectionLabel><h2>{copy.faqTitle}</h2></div>
            <div>{copy.faqs.map(([question, answer]) => (
              <details key={question}><summary>{question}</summary><p>{answer}</p></details>
            ))}</div>
          </div>
        </section>

        <div className={`corp ${styles.inquiry}`}><Contact japanLocale={locale} /></div>
      </main>
      <footer className="gcc-ar-footer">
        <div className={`gcc-ar-shell ${styles.footer}`}>
          <span>© 2026 PT Daya Talenta Global</span>
          <a href={`/${siteLocale}/privacy`}>{label.privacy}</a>
        </div>
      </footer>
    </div>
  );
}
