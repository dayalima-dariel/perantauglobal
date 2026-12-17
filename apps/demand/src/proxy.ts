import { NextRequest, NextResponse } from "next/server";
import { getArticle, getPublishedArticlePaths } from "@/lib/articles";
import { isLocale } from "@/lib/locales";

const NON_PAGE_PREFIXES = ["/api", "/_next", "/images", "/fonts"];
const NON_PAGE_FILES = ["/favicon.ico", "/robots.txt", "/sitemap.xml"];
const LEGACY_CANDIDATE_ARTICLE_SLUGS = new Set([
  "memahami-langkah-awal-menuju-karier-global",
  "memulai-karier-global-dengan-persiapan-yang-tepat",
]);

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (NON_PAGE_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)) ||
      NON_PAGE_FILES.includes(pathname) || /\.[a-z0-9]+$/i.test(pathname)) {
    return NextResponse.next();
  }

  if (/^\/ar\/japan\/?$/.test(pathname)) {
    const destination = request.nextUrl.clone();
    destination.pathname = "/en/japan";
    return NextResponse.redirect(destination, 308);
  }

  const firstSegment = pathname.split("/")[1];
  const locale = isLocale(firstSegment) ? firstSegment : "en";
  const articleSlug = isLocale(firstSegment) ? pathname.split("/")[3] : pathname.split("/")[2];
  const isArticlePath = isLocale(firstSegment)
    ? pathname.split("/")[2] === "articles"
    : pathname.split("/")[1] === "articles";
  if (isArticlePath && articleSlug && pathname.split("/").filter(Boolean).length === (isLocale(firstSegment) ? 3 : 2)) {
    let legacyTarget: string | undefined;
    if (LEGACY_CANDIDATE_ARTICLE_SLUGS.has(articleSlug)) {
      const candidateLocale = isLocale(firstSegment) ? firstSegment : "id";
      legacyTarget = `/${candidateLocale}/for-candidates`;
    } else if (articleSlug === "mengapa-employer-global-membutuhkan-partner-talenta") {
      const paths = getPublishedArticlePaths("recruitment-partner-evaluation");
      legacyTarget = paths[locale] ?? paths.en;
    } else if (articleSlug === "belajar-dari-cerita-perantau-global") {
      legacyTarget = `/${locale}/articles`;
    }
    if (legacyTarget) {
      const destination = request.nextUrl.clone();
      destination.pathname = legacyTarget;
      return NextResponse.redirect(destination, 308);
    }

    const article = getArticle(articleSlug, locale)
      ?? getArticle(articleSlug, "en")
      ?? getArticle(articleSlug, "id")
      ?? getArticle(articleSlug, "ar");

    if (article) {
      const paths = getPublishedArticlePaths(article.group);
      const target = (isLocale(firstSegment) ? paths[locale] : paths[article.locale]) ?? paths[article.locale];
      if (target && target !== pathname.replace(/\/$/, "")) {
        const destination = request.nextUrl.clone();
        destination.pathname = target;
        return NextResponse.redirect(destination, 308);
      }
    }
  }

  if (isLocale(firstSegment) || pathname.replace(/\/$/, "") === "/ja/japan") {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-dtg-locale", firstSegment);
    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  const destination = request.nextUrl.clone();
  destination.pathname = pathname === "/" ? "/en" : `/en${pathname}`;
  return NextResponse.redirect(destination, 308);
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|images|fonts|favicon.ico|robots.txt|sitemap.xml).*)"],
};

