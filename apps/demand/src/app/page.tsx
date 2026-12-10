import Link from "next/link";
import Image from "next/image";
import { headers } from "next/headers";
import { CorporateFooter } from "@/components/corporate/CorporateFooter";
import { CorporateNav } from "@/components/corporate/CorporateNav";
import { ManyFacesSectors } from "@/components/corporate/ManyFacesSectors";
import { FeatureIcon } from "@/components/corporate/FeatureIcon";
import { getArticles, type ArticleLocale } from "@/lib/articles";
import { waLink } from "@/lib/site-config";
import { HomeHeroVisuals } from "@/components/corporate/HomeHeroVisuals";

const outcomeDescriptions = {
  "en": [
    "Define the role, responsibilities, and conditions.",
    "Assess experience against the demands of the role.",
    "Identify strengths and preparation gaps.",
    "Clarify responsibilities, documents, and next steps.",
    "Support the employer and worker after joining.",
    "Plan staffing around long-term business needs."
  ],
  "id": [
    "Tentukan peran, tanggung jawab, dan kondisi kerja.",
    "Nilai pengalaman sesuai kebutuhan posisi.",
    "Identifikasi kekuatan dan kebutuhan persiapan.",
    "Perjelas tanggung jawab, dokumen, dan langkah berikutnya.",
    "Dukung perusahaan dan pekerja setelah mulai bekerja.",
    "Rencanakan kebutuhan tenaga kerja untuk jangka panjang."
  ],
  "ar": [
    "حدّد الدور والمسؤوليات وظروف العمل.",
    "قيّم الخبرة وفق متطلبات الوظيفة.",
    "حدّد نقاط القوة وما يحتاج إلى إعداد.",
    "وضّح المسؤوليات والمستندات والخطوات التالية.",
    "ادعم صاحب العمل والموظف بعد بدء العمل.",
    "خطّط للتوظيف وفق احتياجات العمل على المدى الطويل."
  ]
};

const candidateCopy = {
  en: { title: "Looking for a job abroad?", description: "Explore overseas job opportunities and apply through Perantau Global.", action: "Explore jobs on Perantau Global" },
  id: { title: "Sedang mencari kerja di luar negeri?", description: "Temukan lowongan kerja luar negeri dan kirim lamaran melalui Perantau Global.", action: "Lihat lowongan di Perantau Global" },
  ar: { title: "تبحث عن فرصة عمل في الخارج؟", description: "تصفّح فرص العمل في الخارج وقدّم طلبك عبر Perantau Global.", action: "تصفّح الوظائف على Perantau Global" },
};

export default async function HomePage() {
  const requestHeaders = await headers();
  const rawLocale = requestHeaders.get("x-dtg-locale");
  const locale: ArticleLocale = rawLocale === "id" || rawLocale === "ar" ? rawLocale : "en";
  const candidate = candidateCopy[locale];
  const latestArticles = [...getArticles(locale)].sort((a, b) => Date.parse(b.publishedAt ?? "") - Date.parse(a.publishedAt ?? "")).slice(0, 4);

  return (
    <main className="corp">
      <CorporateNav />

      <section className="corp-hero" id="top">
        <div className="corp-hero-copy"><div className="corp-hero-primary"><h1>Grow Your Business. <em className="corp-hero-highlight">Hire Indonesian Talent With Confidence</em></h1><p className="corp-lede">When service quality, capacity, or operational continuity is under pressure, DTG helps turn a workforce need into a clearer hiring route—from relevant talent and readiness evidence to documentation, mobility, and aftercare.</p><div className="corp-actions"><a className="corp-button" href={waLink("Hello DTG, I would like to discuss an employer workforce need.")} target="_blank" rel="noreferrer">Discuss your needs</a><Link className="corp-text-link" href="/services">See how DTG supports the hiring journey</Link></div></div></div>
        <div className="corp-hero-visual-stage"><HomeHeroVisuals /></div>
      </section>

      <aside className="corp-home-candidates" aria-labelledby="candidate-route-title">
        <div className="corp-home-candidate-banner">
          <FeatureIcon name="briefcase" />
          <div className="corp-home-candidate-copy">
            <h2 id="candidate-route-title">{candidate.title}</h2>
            <p>{candidate.description}</p>
          </div>
          <a className="corp-home-candidate-cta" href="https://www.perantauglobal.com/">{candidate.action}</a>
          <div className="corp-home-candidate-photo" aria-hidden="true">
            <Image src="/images/dtg-candidate-banner-portrait.webp" alt="" fill sizes="(max-width: 800px) 1px, 238px" />
          </div>
        </div>
      </aside>

      <section className="corp-many-faces"><div className="corp-many-faces-visual"><Image src="/images/dtg-many-faces-group-v2.png" alt="A single group photograph illustrating Indonesian workers across healthcare, care, hospitality, technical, logistics, agriculture, and transport contexts" fill sizes="(max-width: 800px) 100vw, 46vw" /><span>MANY FACES OF INDONESIAN TALENT</span><small className="corp-image-note">Illustrative sector contexts only—not a candidate roster, placement claim, or testimonial.</small></div><div className="corp-many-faces-copy"><p className="corp-kicker">MANY FACES OF INDONESIAN TALENT</p><h2>Many faces. <em>Diverse potential</em> for growing businesses.</h2><p>Across relevant workforce sectors, Indonesian talent can bring different strengths to different business needs. DTG helps employers look beyond the CV by making relevant experience, demonstrated readiness and remaining gaps clearer before commitment.</p><ManyFacesSectors /></div></section>

      <section className="corp-clients"><div className="corp-clients-heading"><p className="corp-kicker">THE BUSINESS OUTCOME</p><h2>Clearer decisions that help you <em>stay focused on the business.</em></h2><p>DTG turns talent potential into an informed hiring decision.</p><div className="impact-rail"><span>NEED</span><i /> <span>FIT</span><i /> <span>READINESS</span><i /> <span>GROWTH</span></div></div><div className="corp-logo-grid"><div><FeatureIcon name="briefcase" /><strong>Role clarity</strong><p>{outcomeDescriptions[locale][0]}</p></div><div><FeatureIcon name="people" /><strong>Relevant experience</strong><p>{outcomeDescriptions[locale][1]}</p></div><div><FeatureIcon name="clipboardCheck" /><strong>Readiness insight</strong><p>{outcomeDescriptions[locale][2]}</p></div><div><FeatureIcon name="milestones" /><strong>Controlled route</strong><p>{outcomeDescriptions[locale][3]}</p></div><div><FeatureIcon name="support" /><strong>Aftercare</strong><p>{outcomeDescriptions[locale][4]}</p></div><div><FeatureIcon name="growth" /><strong>Business growth</strong><p>{outcomeDescriptions[locale][5]}</p></div></div></section>

      <section className="corp-regions" id="regions"><div className="corp-regions-title"><p className="corp-kicker">MARKET CONVERSATIONS</p><h2>One Indonesia talent partner.<br /><em>Three market conversations.</em></h2></div><div className="region-cards"><Link href="/saudi-gcc" className="region-card market-card-gcc"><h3>Saudi Arabia<br />&amp; GCC</h3><span className="corp-market-cta">Learn more</span></Link><Link href="/europe" className="region-card market-card-europe"><h3>Europe</h3><span className="corp-market-cta">Learn more</span></Link><Link href="/japan" className="region-card market-card-japan"><h3>Japan</h3><span className="corp-market-cta">Learn more</span></Link></div></section>

      {latestArticles.length > 0 && <section className="corp-home-insights"><div className="corp-home-insights-header"><div className="corp-insights-intro"><p className="corp-kicker">ARTICLES</p><h2>Perspectives on people<br />and <em>global work.</em></h2></div><Link className="corp-insights-cta" href={`/${locale}/articles`}>View all articles</Link></div><div className="corp-home-insight-list">{latestArticles.map((article) => <article key={article.id}><Link className="corp-home-insight-image" href={`/${locale}/articles/${article.slug}`} aria-label={`Read ${article.title}`}><Image src={article.cover} alt="" fill sizes="(max-width: 800px) 100vw, 23vw" /></Link><div className="corp-home-insight-body">{article.publishedAt && <time>{article.publishedAt}</time>}<small>{article.category}</small><p>{article.title}</p><span className="corp-home-insight-publisher">Daya Talenta Global</span><Link className="corp-home-article-cta" href={`/${locale}/articles/${article.slug}`}>Read article</Link></div></article>)}</div></section>}

      <section className="corp-home-employer" id="contact"><div className="corp-home-employer-panel"><p className="corp-kicker">EMPLOYER INQUIRY</p><h2>Ready To Build A Clearer<br /><em>Global Workforce Route?</em></h2><p className="corp-contact-intro">Start with the business need. DTG will help shape the right conversation around role fit, readiness, and a managed route forward.</p><a href={waLink("Hello DTG, I would like to discuss an employer workforce need.")} target="_blank" rel="noreferrer" className="corp-button">Discuss your needs</a></div></section>

      <CorporateFooter />
    </main>
  );
}

