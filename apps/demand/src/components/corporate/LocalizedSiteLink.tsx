"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { isLocale, localizedPath, LOCALIZED_ROUTES } from "@/lib/locales";

const pageRoutes = new Set<string>([...LOCALIZED_ROUTES, "saudi-gcc"]);

export default function LocalizedSiteLink({ href, ...props }: ComponentProps<typeof Link>) {
  const locale = usePathname().split("/")[1];
  const path = typeof href === "string" ? href.split(/[?#]/)[0] : "";
  const route = path.slice(1).replace(/\/$/, "");
  if (isLocale(locale) && typeof href === "string" && path.startsWith("/") &&
      (pageRoutes.has(route) || route.startsWith("articles/"))) {
    return <Link {...props} href={localizedPath(locale, href)} />;
  }
  return <Link {...props} href={href} />;
}
