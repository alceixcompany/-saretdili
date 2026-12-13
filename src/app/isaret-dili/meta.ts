import type { Metadata } from "next";
import { ISARET } from "@/lib/isaret/contact";

export function pageMeta(title: string, description: string, path: string): Metadata {
  const url = `${ISARET.url}${path === "/" ? "" : path}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages: { "tr-TR": url } },
    openGraph: { title, description, url, siteName: ISARET.brand, locale: "tr_TR", type: "website", images: [{ url: "/isaret/og.png", width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title, description, images: ["/isaret/og.png"] },
    robots: { index: true, follow: true },
  };
}
