import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "./isaret.css";
import { getRequestSiteConfig } from "@/lib/server-seo";
import { Header, MobileBar } from "@/components/isaret/ui";
import { Footer } from "@/components/isaret/blocks";
import JsonLd from "@/components/JsonLd";
import { orgJsonLd } from "@/components/isaret/blocks";
import { ISARET } from "@/lib/isaret/contact";

export const metadata: Metadata = {
  metadataBase: new URL(ISARET.url),
  title: { default: "İşaret Dili Tercümanı | Yeminli, İstanbul ve Online", template: "%s" },
  applicationName: ISARET.brand,
  icons: { icon: [{ url: "/isaret/icon.svg", type: "image/svg+xml" }], apple: "/isaret/apple-icon.png" },
  openGraph: { siteName: ISARET.brand, locale: "tr_TR", type: "website", images: [{ url: "/isaret/og.png", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
  other: { "theme-color": "#0f2747" },
};

export default async function IsaretLayout({ children }: { children: React.ReactNode }) {
  const site = await getRequestSiteConfig();
  if (!site.isIsaretDomain && process.env.ISARET_PREVIEW !== "1") notFound();
  return (
    <div className="ids-root">
      <a href="#icerik" className="ids-skip">İçeriğe geç</a>
      <Header />
      <main id="icerik">{children}</main>
      <Footer />
      <MobileBar />
      <JsonLd data={orgJsonLd()} />
    </div>
  );
}
