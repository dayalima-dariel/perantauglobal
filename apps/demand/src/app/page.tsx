import Link from "next/link";
import Image from "next/image";
import { headers } from "next/headers";
import { CorporateFooter } from "@/components/corporate/CorporateFooter";
import { CorporateNav } from "@/components/corporate/CorporateNav";
import { ManyFacesSectors } from "@/components/corporate/ManyFacesSectors";
import { FeatureIcon } from "@/components/corporate/FeatureIcon";
import { getArticles, type ArticleLocale } from "@/lib/articles";
import { waLink } from "@/lib/site-config";

export default async function HomePage() {
  const requestHeaders = await headers();
  const rawLocale = requestHeaders.get("x-dtg-locale");
  const locale: ArticleLocale = rawLocale === "id" || rawLocale === "ar" ? rawLocale : "en";
  const latestArticles = [...getArticles(locale)].sort((a, b) => Date.parse(b.publishedAt ?? "") - Date.parse(a.publishedAt ?? "")).slice(0, 4);

  return (
    <main className="corp">
      <CorporateNav />

      <section className="corp-hero" id="top">
        <div className="corp-hero-copy"><div className="corp-hero-primary"><h1>Grow Your Business. <em className="corp-hero-highlight">Hire Indonesian Talent With Confidence</em></h1><p className="corp-lede">When service quality, capacity, or operational continuity is under pressure, DTG helps turn a workforce need into a clearer hiring route—from relevant talent and readiness evidence to documentation, mobility, and aftercare.</p><div className="corp-actions"><a className="corp-button" href={waLink("Hello DTG, I would like to discuss an employer workforce need.")} target="_blank" rel="noreferrer">Discuss your needs</a><Link className="corp-text-link" href="/services">See how DTG supports the hiring journey</Link></div></div></div>
        <div className="corp-hero-statement"><Image className="corp-hero-visual" src="/images/dtg-employer-readiness-hero-v2.png" alt="Indonesian professionals discussing a workforce readiness plan" fill priority sizes="(max-width: 800px) 100vw, 54vw" /></div>
      </section>

      <section className="corp-many-faces"><div className="corp-many-faces-visual"><Image src="/images/dtg-many-faces-group-v2.png" alt="A single group photograph illustrating Indonesian workers across healthcare, care, hospitality, technical, logistics, agriculture, and transport contexts" fill sizes="(max-width: 800px) 100vw, 46vw" /><span>MANY FACES OF INDONESIAN TALENT</span><small className="corp-image-note">Illustrative sector contexts only—not a candidate roster, placement claim, or testimonial.</small></div><div className="corp-many-faces-copy"><p className="corp-kicker">MANY FACES OF INDONESIAN TALENT</p><h2>Many faces. <em>Diverse potential</em> for growing businesses.</h2><p>Across relevant workforce sectors, Indonesian talent can bring different strengths to different business needs. DTG helps employers look beyond the CV by making relevant experience, demonstrated readiness and remaining gaps clearer before commitment.</p><ManyFacesSectors /></div></section>

      <section className="corp-clients"><div className="corp-clients-heading"><p className="corp-kicker">THE BUSINESS OUTCOME</p><h2>Clearer decisions that help you <em>stay focused on the business.</em></h2><p>DTG turns talent potential into an informed hiring decision.</p><div className="impact-rail"><span>NEED</span><i /> <span>FIT</span><i /> <span>READINESS</span><i /> <span>GROWTH</span></div></div><div className="corp-logo-grid"><div><FeatureIcon name="search" /><strong>Role clarity</strong><span>Define the pressure.</span></div><div><FeatureIcon name="people" /><strong>Relevant experience</strong><span>See the fit.</span></div><div><FeatureIcon name="check" /><strong>Readiness insight</strong><span>Know the gaps.</span></div><div><FeatureIcon name="route" /><strong>Controlled route</strong><span>Coordinate the journey.</span></div><div><FeatureIcon name="heart" /><strong>Aftercare</strong><span>Support the start.</span></div><div><FeatureIcon name="chart" /><strong>Business growth</strong><span>Strengthen momentum.</span></div></div></section>

      <section className="corp-regions" id="regions"><div className="corp-regions-title"><p className="corp-kicker">MARKET CONVERSATIONS</p><h2>One Indonesia talent partner.<br /><em>Three market conversations.</em></h2></div><div className="region-cards"><Link href="/saudi-gcc" className="region-card market-card-gcc"><h3>Saudi Arabia<br />&amp; GCC</h3><span>Learn more</span></Link><Link href="/europe" className="region-card market-card-europe"><h3>Europe</h3><span>Learn more</span></Link><Link href="/japan" className="region-card market-card-japan"><h3>Japan</h3><span>Learn more</span></Link></div></section>

      {latestArticles.length > 0 && <section className="corp-home-insights"><div className="corp-insights-intro"><p className="corp-kicker">ARTICLES</p><h2>Perspectives on people<br />and <em>global work.</em></h2></div><div className="corp-home-insight-list">{latestArticles.map((article) => <article key={article.id}><Link className="corp-home-insight-image" href={`/articles/${article.slug}`} aria-label={`Read ${article.title}`}><Image src={article.cover} alt="" fill sizes="(max-width: 800px) 100vw, 23vw" /></Link><div className="corp-home-insight-body">{article.publishedAt && <time>{article.publishedAt}</time>}<small>{article.category}</small><p>{article.title}</p><span className="corp-home-insight-publisher">Daya Talenta Global</span><b><Link href={`/articles/${article.slug}`}>Read article</Link></b></div></article>)}</div><Link className="corp-insights-cta" href="/articles">View all articles</Link></section>}

      <section className="corp-contact" id="contact"><p className="corp-kicker">EMPLOYER INQUIRY</p><h2>Ready To Build A Clearer<br /><em>Global Workforce Route?</em></h2><p className="corp-contact-intro">Start with the business need. DTG will help shape the right conversation around role fit, readiness, and a managed route forward.</p><a href={waLink("Hello DTG, I would like to discuss an employer workforce need.")} target="_blank" rel="noreferrer" className="corp-button">Discuss your needs</a></section>

      <CorporateFooter />
    </main>
  );
}

