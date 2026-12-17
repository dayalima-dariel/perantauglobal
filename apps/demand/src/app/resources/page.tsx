import Link from "@/components/corporate/LocalizedSiteLink";
import { CorporateFooter } from "@/components/corporate/CorporateFooter";
import { CorporateNav } from "@/components/corporate/CorporateNav";
import { CorporateCtaBanner } from "@/components/corporate/CorporateCtaBanner";
import { FeatureIcon } from "@/components/corporate/FeatureIcon";

const P3MI_GUIDE = "/downloads/hiring-indonesian-talent-through-p3mi.pdf";

const resources = [
  ["document", "DTG Company Profile", "A concise employer-facing introduction to DTG, its role in the Dayalima Group, market focus, and accountable workforce approach.", "Company profile", "Company overview"],
  ["route", "How DTG Works", "See how DTG helps employers define roles, assess candidates, coordinate arrival, and plan support after joining.", "View the process", "Service approach"],
  ["briefcase", "Hiring Indonesian Talent Through P3MI", "A practical guide to the employer hiring route through a licensed P3MI, including placement steps and the documents employers need to prepare.", "Download the guide (PDF)", "PDF guide"],
] as const;

export default function ResourcesPage() {
  return <main className="corp corp-resources"><CorporateNav />
    <section className="corp-inner-hero"><p className="corp-kicker">EMPLOYER RESOURCES</p><h1>Hiring guides and documents for employers</h1><p>Read the DTG company profile, see how recruitment works, and download the P3MI hiring guide.</p></section>
    <section className="corp-resource-grid">{resources.map(([icon, title, copy, cta, status]) => {
      const isGuide = title === "Hiring Indonesian Talent Through P3MI";
      return <article key={title}><div className="corp-resource-card-top"><FeatureIcon name={icon} /><small>{status}</small></div><h2>{isGuide ? <a href={P3MI_GUIDE} download>{title}</a> : title}</h2><p>{copy}</p>{isGuide ? <a className="corp-resource-link" href={P3MI_GUIDE} download>{cta}</a> : <Link className="corp-resource-link" href="/contact">{cta}</Link>}</article>;
    })}</section>
    <CorporateCtaBanner label="EMPLOYER RESOURCES" title="Need guidance for a specific role?" description="Share the country and role so we can discuss which documents to prepare." />
    <CorporateFooter />
  </main>;
}
