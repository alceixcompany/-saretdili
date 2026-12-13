import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { ISARET } from "@/lib/isaret/contact";
import { services } from "@/lib/isaret/services";
import { districts, districtPath } from "@/lib/isaret/districts";
import { Cta, ServiceIcon } from "./ui";

export const abs = (path: string) => `${ISARET.url}${path === "/" ? "" : path}`;

export function Faq({ items, title = "Sık sorulan sorular" }: { items: [string, string][]; title?: string }) {
  return (
    <section className="ids-section" aria-labelledby="sss">
      <div className="ids-wrap ids-narrow">
        <h2 id="sss">{title}</h2>
        <div className="ids-faq">
          {items.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: items.map(([q, a]) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        }}
      />
    </section>
  );
}

export function Crumbs({ items }: { items: { name: string; path: string }[] }) {
  const all = [{ name: "Ana sayfa", path: "/" }, ...items];
  return (
    <>
      <nav className="ids-crumbs" aria-label="Sayfa konumu">
        {all.map((c, i) =>
          i < all.length - 1 ? (
            <span key={c.path}>
              <Link href={c.path}>{c.name}</Link> <span aria-hidden>›</span>{" "}
            </span>
          ) : (
            <span key={c.path} aria-current="page">
              {c.name}
            </span>
          ),
        )}
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.name,
            item: abs(c.path),
          })),
        }}
      />
    </>
  );
}

export function ServiceGrid({ exclude, compact }: { exclude?: string; compact?: boolean }) {
  return (
    <div className={`ids-grid ${compact ? "ids-grid-compact" : ""}`}>
      {services
        .filter((s) => s.slug !== exclude)
        .map((s) => (
          <Link key={s.slug} href={`/${s.slug}`} className="ids-card">
            <span className="ids-card-icon">
              <ServiceIcon name={s.icon} />
            </span>
            <strong>{s.nav}</strong>
            {!compact && <span className="ids-card-text">{s.card}</span>}
            <span className="ids-card-more">Ayrıntılar →</span>
          </Link>
        ))}
    </div>
  );
}

export function DistrictCloud({ exclude }: { exclude?: string }) {
  return (
    <div className="ids-cloud">
      {districts
        .filter((x) => x.slug !== exclude)
        .map((x) => (
          <Link key={x.slug} href={districtPath(x)}>
            {x.name}
          </Link>
        ))}
    </div>
  );
}

export function BigCta({ where, title, text }: { where: string; title?: string; text?: string }) {
  return (
    <section className="ids-bigcta">
      <div className="ids-wrap">
        <h2>{title || "Tercümana hemen ulaşın"}</h2>
        <p>
          İşlemin türünü, yerini, tarihini ve saatini paylaşın; uygunluk ve ücret bilgisini randevu kesinleşmeden önce
          iletelim.
        </p>
        <Cta where={where} text={text} />
        <p className="ids-bigcta-small">
          Telefon: <a href={`tel:${ISARET.phone}`}>{ISARET.phoneDisplay}</a> · WhatsApp: {ISARET.whatsappDisplay}
        </p>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="ids-footer">
      <div className="ids-wrap ids-footer-grid">
        <div>
          <p className="ids-footer-brand">İşaret Dili Tercüman</p>
          <p>
            Yeminli ve bilirkişi kimlikli Türk İşaret Dili tercümanlığı. İstanbul'un tüm ilçelerinde yüz yüze, Türkiye
            genelinde online destek. {ISARET.tagline}.
          </p>
          <p>
            <a href={`tel:${ISARET.phone}`}>{ISARET.phoneDisplay}</a>
            <br />
            WhatsApp: {ISARET.whatsappDisplay}
          </p>
        </div>
        <div>
          <p className="ids-footer-h">Hizmetler</p>
          <ul>
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/${s.slug}`}>{s.nav}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="ids-footer-h">Kurumsal</p>
          <ul>
            <li>
              <Link href="/hakkimizda">Hakkımızda</Link>
            </li>
            <li>
              <Link href="/iletisim">İletişim</Link>
            </li>
            <li>
              <Link href="/istanbul">İstanbul ilçeleri</Link>
            </li>
            <li>
              <Link href="/online-isaret-dili-tercumani">Türkiye geneli online</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="ids-wrap ids-footer-bottom">
        <span>© {new Date().getFullYear()} İşaret Dili Tercüman</span>
        <span>
          Hakları <a href="https://www.alceix.com" target="_blank" rel="noopener">Alceix</a> tarafından saklıdır.
        </span>
      </div>
    </footer>
  );
}

export function orgJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${ISARET.url}/#business`,
    name: ISARET.brand,
    url: ISARET.url,
    telephone: ISARET.phone,
    logo: `${ISARET.url}/isaret/logo.svg`,
    image: `${ISARET.url}/isaret/og.png`,
    description:
      "Yeminli ve bilirkişi kimlikli Türk İşaret Dili tercümanı. Noter, mahkeme, tapu, hastane ve resmi işlemler için İstanbul'da yüz yüze, Türkiye geneli online destek.",
    areaServed: [
      { "@type": "City", name: "İstanbul" },
      { "@type": "Country", name: "Türkiye" },
    ],
    knowsLanguage: ["tr", "tsm"],
    contactPoint: [
      { "@type": "ContactPoint", telephone: ISARET.phone, contactType: "customer service", availableLanguage: ["Turkish", "Turkish Sign Language"] },
    ],
  };
}
