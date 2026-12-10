import { headers } from "next/headers";
import { CorporateCtaBanner } from "@/components/corporate/CorporateCtaBanner";
import { isLocale, localizedPath } from "@/lib/locales";
import type { ReactNode } from "react";
import Link from "next/link";
import { LogoMark } from "@/components/LogoMark";
import { Footer } from "@/components/sections/Footer";

/**
 * Chrome for the legal pages (/privacy, /terms).
 *
 * The site Nav is a scroll-spy header whose links are all same-page anchors
 * (#why, #sectors, ...), so it is dead weight on a standalone route. This is a
 * static header in the same lockup, a neutral brand hero, and a paper card.
 * No scroll-reveal
 * classes: legal copy must render even with scripting off.
 *
 * Prose typography lives in globals.css under `.legal` rather than inline, the
 * same way form controls do. Page-level layout stays inline, like every section.
 */

const HERO_TEXTURE =
  "radial-gradient(900px 440px at 50% -20%,rgba(177,31,43,.2),transparent 60%),repeating-linear-gradient(45deg,rgba(255,255,255,.035) 0,rgba(255,255,255,.035) 1px,transparent 1px,transparent 26px),repeating-linear-gradient(-45deg,rgba(255,255,255,.035) 0,rgba(255,255,255,.035) 1px,transparent 1px,transparent 26px)";

export async function LegalShell({
  title,
  lede,
  effective,
  children,
}: {
  title: string;
  lede: string;
  effective: string;
  children: ReactNode;
}) {
  const rawLocale = (await headers()).get("x-dtg-locale") ?? undefined;
  const locale = isLocale(rawLocale) ? rawLocale : "en";
  const contact = {
    en: { title: "Questions about this page?", description: "Contact DTG for help with this information.", cta: "Contact DTG" },
    id: { title: "Ada pertanyaan tentang halaman ini?", description: "Hubungi DTG jika Anda memerlukan penjelasan.", cta: "Hubungi DTG" },
    ar: { title: "هل لديك أسئلة حول هذه الصفحة؟", description: "تواصل مع DTG للاستفسار عن هذه المعلومات.", cta: "تواصل مع DTG" },
  }[locale];

  return (
    <>
      <header style={{ background: "#F5F1E6", borderBottom: "1px solid #DCD3BE" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "20px var(--dtg-page-gutter)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20 }}>
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: 13, textDecoration: "none" }}>
            <LogoMark size={34} />
            <span style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <span style={{ fontWeight: 700, fontSize: 13.5, letterSpacing: ".09em", color: "#20301F" }}>DAYA TALENTA GLOBAL</span>
              <span className="nav-sub" style={{ fontFamily: "var(--font-mono)", fontSize: 8.5, letterSpacing: ".22em", color: "#8A857A" }}>PART OF DAYALIMA GROUP</span>
            </span>
          </Link>
          <Link href="/#contact" className="navcta" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: 44, background: "#A8452F", color: "#F3EEE1", textAlign: "center", lineHeight: 1.25, textDecoration: "none", fontSize: 13.5, fontWeight: 700, padding: "11px 22px", borderRadius: 7, transition: "background .15s, transform .15s", whiteSpace: "nowrap" }}>
            Request Talent
          </Link>
        </div>
      </header>

      <main>
        <div className="dtg-brand-globe-hero legal-page-hero" style={{ background: "#252223", backgroundImage: HERO_TEXTURE, padding: "var(--dtg-section-space) var(--dtg-page-gutter)" }}>
          <div className="legal-globe-copy" style={{ maxWidth: 860, margin: "0 auto" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 9, marginBottom: 16 }}>
              <span style={{ width: 7, height: 7, background: "#B28A48", transform: "rotate(45deg)", display: "block" }} />
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: ".18em", color: "#E1B6A9" }}>LEGAL</span>
            </div>
            <h1 style={{ margin: "0 0 16px", fontFamily: "var(--font-display)", fontWeight: 500, fontSize: "clamp(32px,4.4vw,50px)", lineHeight: 1.06, letterSpacing: "-.012em", color: "#F5F1E6" }}>
              {title}
            </h1>
            <p style={{ margin: "0 0 22px", fontSize: 15.5, lineHeight: 1.65, color: "#DDD7D1", maxWidth: 640, textWrap: "pretty" }}>{lede}</p>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: ".14em", color: "#B8ADA6" }}>
              EFFECTIVE {effective.toUpperCase()}
            </div>
          </div>
        </div>

        <div style={{ background: "#F0EEEA", padding: "0 var(--dtg-page-gutter) var(--dtg-section-space)" }}>
          <div
            className="legal"
            style={{ background: "#FFFDF9", border: "1px solid #DDD8D1", borderRadius: 14, padding: "clamp(28px,4vw,44px) clamp(22px,5vw,52px)", maxWidth: 860, margin: "0 auto", marginTop: -56, boxShadow: "0 18px 50px rgba(37,34,35,.09)" }}
          >
            {children}
          </div>
        </div>
        <CorporateCtaBanner {...contact} href={localizedPath(locale, "/contact")} />
      </main>

      <Footer market="global" />
    </>
  );
}

/** One numbered clause. The gold mono numeral matches the stat treatment used across the site. */
export function LegalSection({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section className="legal-sec">
      <h2>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: ".64em", fontWeight: 600, letterSpacing: ".06em", color: "#B28A48", marginRight: 11 }}>
          {String(n).padStart(2, "0")}
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}
