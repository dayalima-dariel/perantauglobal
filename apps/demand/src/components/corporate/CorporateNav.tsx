import Link from "next/link";
import Image from "next/image";
import { LanguageSwitch } from "./LanguageSwitch";
import { CorporateMobileMenu } from "./CorporateMobileMenu";
import type { Locale } from "@/lib/locales";
import { waLink } from "@/lib/site-config";

export function CorporateNav({ articlePaths }: { articlePaths?: Partial<Record<Locale, string>> }) {
  return (
    <>
      <nav className="corp-nav" aria-label="Primary navigation">
        <Link href="/" className="corp-brand-logo" aria-label="Daya Talenta Global home"><Image src="/images/logo-dtg-navbar.webp" alt="Daya Talenta Global" width={132} height={53} priority /></Link>
        <div className="corp-nav-links">
          <Link href="/about">About Us</Link>
          <Link href="/services">Workforce solutions</Link>
          <Link href="/resources">Employer resources</Link>
          <details className="corp-nav-dropdown">
            <summary>Markets</summary>
            <div className="corp-nav-dropdown-menu">
              <Link href="/saudi-gcc">Saudi Arabia &amp; GCC</Link>
              <Link href="/europe">Europe</Link>
              <Link href="/japan">Japan</Link>
            </div>
          </details>
          <Link href="/articles">Articles</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div className="corp-nav-actions"><Link className="corp-nav-talent" href="/for-candidates">For candidates</Link><LanguageSwitch alternatePaths={articlePaths} /><a className="corp-nav-cta" href={waLink("Hello DTG, I would like to discuss an employer workforce need.")} target="_blank" rel="noreferrer">Discuss your needs</a><CorporateMobileMenu /></div>
      </nav>
    </>
  );
}
