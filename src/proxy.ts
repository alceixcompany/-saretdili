import { NextResponse, type NextRequest } from "next/server";

/**
 * isaretdilitercuman.com is served by its own page tree under /isaret-dili
 * (separate brand, design and content from eleletercumanlik.com).
 * Every other host keeps the existing El Ele Tercümanlık site and cannot
 * reach the /isaret-dili tree.
 */
const ISARET_HOST = "isaretdilitercuman.com";
const BASE = "/isaret-dili";

// Old El Ele URLs that Google may have indexed on this domain.
const LEGACY_REDIRECTS: Record<string, string> = {
  "/hizmetlerimiz": "/hizmetler",
  "/hizmetlerimiz/turk-isaret-dili": "/",
  "/hizmetlerimiz/yeminli-tercuman": "/yeminli-isaret-dili-tercumani",
  "/hizmetlerimiz/isaret-dili-noter": "/noter-isaret-dili-tercumani",
  "/hizmet-bolgelerimiz": "/istanbul",
  "/dillerimiz": "/",
  "/galeri": "/hakkimizda",
};

function hostOf(req: NextRequest) {
  return (req.headers.get("x-forwarded-host") || req.headers.get("host") || "")
    .split(",")[0]
    .trim()
    .split(":")[0]
    .toLowerCase()
    .replace(/^www\./, "");
}

const MAIN_HOST = "eleletercumanlik.com";
// Old production address on Vercel: send visitors and Google to the real domain.
const LEGACY_VERCEL_HOST = "isaretdili.vercel.app";

export function proxy(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  if (hostOf(req) === LEGACY_VERCEL_HOST) {
    return NextResponse.redirect(`https://${MAIN_HOST}${pathname}${search}`, 301);
  }
  const isIsaret = hostOf(req) === ISARET_HOST;

  if (!isIsaret) {
    if (pathname === BASE || pathname.startsWith(`${BASE}/`)) {
      return NextResponse.rewrite(new URL("/404-isaret", req.url));
    }
    return NextResponse.next();
  }

  // Admin panel and API stay shared.
  if (pathname.startsWith("/admin") || pathname.startsWith("/api")) {
    return NextResponse.next();
  }

  const clean = pathname.replace(/\/+$/, "") || "/";
  const legacy = LEGACY_REDIRECTS[clean];
  if (legacy) {
    return NextResponse.redirect(new URL(legacy, req.url), 301);
  }
  if (
    clean.startsWith("/haberler") ||
    clean.startsWith("/blog") ||
    clean.startsWith("/hizmetlerimiz/") ||
    clean.startsWith("/hizmet-bolgelerimiz/") ||
    clean.startsWith("/dillerimiz/")
  ) {
    return NextResponse.redirect(new URL("/", req.url), 301);
  }

  if (pathname === BASE || pathname.startsWith(`${BASE}/`)) {
    return NextResponse.redirect(
      new URL(pathname.slice(BASE.length) || "/", req.url),
      301,
    );
  }

  const url = req.nextUrl.clone();
  url.pathname = clean === "/" ? BASE : `${BASE}${clean}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: [
    // Skip Next internals and static files, but keep sitemap.xml / robots.txt.
    "/((?!_next/|favicon\\.ico|tid/|isaret/|.*\\.(?:png|jpg|jpeg|webp|svg|gif|ico|css|js|map|woff2?)$).*)",
  ],
};
