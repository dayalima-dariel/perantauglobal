import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CorporateCtaBanner } from "@/components/corporate/CorporateCtaBanner";
import { CorporateFooter } from "@/components/corporate/CorporateFooter";
import { CorporateNav } from "@/components/corporate/CorporateNav";
import { formatArticleDate, getArticles, getArticleLocale } from "@/lib/articles";
import { PAGE_SEO } from "@/lib/locales";

const EMPTY_COPY = {
  en: { intro: "Guides for employers hiring from Indonesia.", empty: "New articles are being prepared. Please check back soon.", all: "All articles", read: "Read article", home: "Home", authority: "By" },
  id: { intro: "Panduan bagi perusahaan yang ingin merekrut tenaga kerja dari Indonesia.", empty: "Artikel baru sedang disiapkan. Silakan kembali nanti.", all: "Semua artikel", read: "Baca artikel", home: "Beranda", authority: "Oleh" },
  ar: { intro: "أدلة لأصحاب العمل حول التوظيف من إندونيسيا.", empty: "يجري إعداد مقالات جديدة. يرجى العودة قريباً.", all: "كل المقالات", read: "اقرأ المقال", home: "الرئيسية", authority: "بقلم" },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = getArticleLocale(raw);
  if (!locale) return {};
  const copy = PAGE_SEO[locale].articles;
  return {
    title: copy.title,
    description: copy.description,
    alternates: { canonical: `/${locale}/articles`, languages: { en: "/en/articles", id: "/id/articles", ar: "/ar/articles" } },
    openGraph: { title: copy.title, description: copy.description, url: `/${locale}/articles`, locale: locale === "ar" ? "ar_SA" : locale === "id" ? "id_ID" : "en_US" },
  };
}

export default async function LocalizedArticlesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = getArticleLocale(raw);
  if (!locale) notFound();
  const articles = getArticles(locale);
  const copy = EMPTY_COPY[locale];
  const banner = {
    en: { title: "Planning to hire from Indonesia?", description: "See how DTG helps employers prepare and recruit.", cta: "Explore workforce solutions" },
    id: { title: "Berencana merekrut dari Indonesia?", description: "Lihat cara DTG membantu perusahaan menyiapkan dan menjalankan rekrutmen.", cta: "Lihat layanan rekrutmen" },
    ar: { title: "هل تخطط للتوظيف من إندونيسيا؟", description: "تعرّف على كيفية مساعدة DTG لأصحاب العمل في التحضير والتوظيف.", cta: "استكشف خدمات التوظيف" },
  }[locale];

  return (
    <main className="corp" lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <CorporateNav />
      <section className="dtg-articles-hero">
        <p className="dtg-breadcrumb"><Link href={`/${locale}`}>{copy.home}</Link><span>/</span> {copy.all}</p>
        <h1>{copy.all}</h1>
        <p>{copy.intro}</p>
      </section>
      <section className="dtg-articles-content">
        {articles.length ? (
          <>
            <nav className="dtg-article-tabs" aria-label={copy.all}><span className="is-active">{copy.all} <b>({articles.length})</b></span></nav>
            <div className="dtg-article-grid">
              {articles.map((article) => (
                <article className="dtg-article-card" key={article.id}>
                  <Link className="dtg-article-image" href={`/${locale}/articles/${article.slug}`} aria-label={`${copy.read}: ${article.title}`}>
                    <Image src={article.cover} alt="" fill sizes="(max-width: 760px) 100vw, 33vw" />
                  </Link>
                  <p className="dtg-article-category">{article.category}</p>
                  <p className="dtg-article-publisher"><span>{copy.authority}</span><strong>Daya Talenta Global</strong></p>
                  {article.publishedAt && <p className="dtg-article-date">{formatArticleDate(article.publishedAt, locale)}</p>}
                  <h2><Link href={`/${locale}/articles/${article.slug}`}>{article.title}</Link></h2>
                  <p className="dtg-article-excerpt">{article.excerpt}</p>
                  <Link className="dtg-read-more" href={`/${locale}/articles/${article.slug}`}>{copy.read}</Link>
                </article>
              ))}
            </div>
          </>
        ) : (
          <p className="dtg-article-empty" role="status">{copy.empty}</p>
        )}
      </section>
      <CorporateCtaBanner {...banner} href={`/${locale}/services`} />
      <CorporateFooter />
    </main>
  );
}

