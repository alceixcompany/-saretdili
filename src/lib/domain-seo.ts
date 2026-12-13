import { tidImages } from "./tid-images";
import {
  domainProfiles,
  getDomainProfile,
  type DomainProfileId,
} from "./domain-content";
export type SiteAddress = {
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  postalCode: string;
  addressCountry: string;
  display: string;
};
export type SiteGeo = { latitude: number; longitude: number };
export type SiteConfig = {
  profileId?: DomainProfileId;
  isEleEleDomain?: true;
  isIsaretDomain?: true;
  name: string;
  shortName: string;
  domain: string;
  url: string;
  locale: string;
  language: string;
  phone: string;
  phoneDisplay: string;
  whatsapp: string;
  whatsappDisplay: string;
  email: string;
  instagram: string;
  instagramHandle: string;
  address: SiteAddress;
  geo: SiteGeo;
  defaultImage: string;
  logo: string;
  locationName: string;
  title: string;
  titleTemplate: string;
  description: string;
  ogDescription: string;
  keywords: readonly string[];
  areaServed: readonly string[];
};
// The primary site and every registered domain have explicit, trusted origins.
const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://isaretdili.vercel.app"
).replace(/\/$/, "");
export const defaultSiteConfig: SiteConfig = {
  name: "El Ele Tercümanlık — İşaret Dili & Tercümanlık",
  shortName: "El Ele Tercümanlık",
  domain: new URL(siteUrl).hostname,
  url: siteUrl,
  locale: "tr_TR",
  language: "tr",
  phone: "+905346420476",
  phoneDisplay: "0534 642 04 76",
  whatsapp: "+905451892665",
  whatsappDisplay: "0545 189 26 65",
  email: "",
  instagram: "",
  instagramHandle: "",
  address: {
    streetAddress: "",
    addressLocality: "",
    addressRegion: "",
    postalCode: "",
    addressCountry: "TR",
    display: "",
  },
  geo: { latitude: 0, longitude: 0 },
  defaultImage: tidImages.socialPreview,
  logo: "/tid/brand/elele-logo-horizontal.png",
  locationName: "Türkiye",
  title: "El Ele Tercümanlık | Türk İşaret Dili, Yeminli Tercüman ve Noter",
  titleTemplate: "%s | El Ele Tercümanlık",
  description:
    "Türk İşaret Dili tercümanlığı, yeminli tercüman ve noter işlemlerinde işaret dili desteği. Erişilebilir iletişim için El Ele Tercümanlık ile randevu talep edin.",
  ogDescription:
    "Her işaret, bir köprü. Türk İşaret Dili, yeminli tercüman ve noter işlemlerinde yanınızdayız.",
  keywords: [
    "türk işaret dili tercümanı",
    "TİD tercüman",
    "yeminli tercüman",
    "işaret dili noter",
    "işaret dili tercümanlığı",
  ],
  areaServed: ["Türkiye"],
};
export function normalizeHost(host?: string | null) {
  return (host || "")
    .split(",")[0]
    .trim()
    .split(":")[0]
    .toLowerCase()
    .replace(/^www\./, "");
}
export const domainSeoConfigs: Record<string, SiteConfig> = {
  [normalizeHost(defaultSiteConfig.domain)]: defaultSiteConfig,
  "isaretdili.vercel.app": defaultSiteConfig,
  ...Object.fromEntries(
    Object.entries(domainProfiles).map(([id, profile]) => {
      const content = getDomainProfile(id as DomainProfileId)!;
      return [
        profile.host,
        {
          ...defaultSiteConfig,
          profileId: id as DomainProfileId,
          name: `El Ele Tercümanlık | ${content.title}`,
          shortName: "El Ele Tercümanlık",
          domain: profile.host,
          url: profile.url,
          title: `${content.title} | El Ele Tercümanlık`,
          titleTemplate: "%s | El Ele Tercümanlık",
          description: content.description,
          ogDescription: content.description,
          keywords: [
            content.title.toLocaleLowerCase("tr-TR"),
            "belge tercümesi",
            "tercüme hizmetleri",
          ],
        } satisfies SiteConfig,
      ];
    }),
  ),
};
export const ISARET_HOST = "isaretdilitercuman.com";
export const isaretSiteConfig: SiteConfig = {
  ...defaultSiteConfig,
  isIsaretDomain: true,
  name: "İşaret Dili Tercüman",
  shortName: "İşaret Dili Tercüman",
  domain: ISARET_HOST,
  url: `https://${ISARET_HOST}`,
  logo: "/isaret/logo.svg",
  defaultImage: "/isaret/og.png",
  locationName: "İstanbul",
  title: "İşaret Dili Tercümanı | Yeminli, İstanbul ve Online",
  titleTemplate: "%s | İşaret Dili Tercüman",
  description:
    "Yeminli ve bilirkişi kimlikli Türk İşaret Dili tercümanı. Noter, mahkeme, hastane ve resmi işlemler için İstanbul'da yüz yüze, Türkiye geneli online destek.",
  ogDescription:
    "Noter, mahkeme, tapu, hastane ve resmi işlemlerde yeminli işaret dili tercümanı. İstanbul'da yüz yüze, Türkiye geneli online.",
  keywords: [
    "işaret dili tercümanı",
    "yeminli işaret dili tercümanı",
    "noter işaret dili tercümanı",
    "mahkeme işaret dili tercümanı",
    "online işaret dili tercümanı",
    "istanbul işaret dili tercümanı",
  ],
  areaServed: ["İstanbul", "Türkiye"],
};
export function getSiteConfigByHost(host?: string | null): SiteConfig {
  const key = normalizeHost(host);
  if (key === ISARET_HOST) {
    return isaretSiteConfig;
  }
  if (key === "eleletercumanlik.com") {
    return { ...defaultSiteConfig, isEleEleDomain: true };
  }
  return Object.prototype.hasOwnProperty.call(domainSeoConfigs, key)
    ? domainSeoConfigs[key]
    : defaultSiteConfig;
}
export function getAllSiteConfigs() {
  return [
    ...new Map(
      Object.values(domainSeoConfigs).map((site) => [site.url, site]),
    ).values(),
  ];
}
