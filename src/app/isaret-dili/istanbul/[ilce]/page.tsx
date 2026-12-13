import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { abs, BigCta, Crumbs, Faq, ServiceGrid } from "@/components/isaret/blocks";
import { Cta } from "@/components/isaret/ui";
import {
  districtByName,
  districtCopy,
  districtFaqs,
  districtFromParam,
  districtPath,
  districts,
  suffix,
} from "@/lib/isaret/districts";
import { pageMeta } from "../../meta";

export const dynamicParams = false;
export function generateStaticParams() {
  return districts.map((x) => ({ ilce: `${x.slug}-isaret-dili-tercumani` }));
}

export async function generateMetadata({ params }: { params: Promise<{ ilce: string }> }) {
  const x = districtFromParam((await params).ilce);
  if (!x) return {};
  return pageMeta(
    `${x.name} İşaret Dili Tercümanı | Yeminli, Yüz Yüze`,
    `${suffix(x.name, "da")} noter, mahkeme, tapu, hastane ve resmi işlemler için yeminli işaret dili tercümanı. Randevu için hemen arayın ya da WhatsApp'tan yazın.`,
    districtPath(x),
  );
}

export default async function IlcePage({ params }: { params: Promise<{ ilce: string }> }) {
  const x = districtFromParam((await params).ilce);
  if (!x) notFound();
  const i = districts.indexOf(x);
  const c = districtCopy(x, i);
  const loc = suffix(x.name, "da");
  const waText = `Merhaba, ${loc} işaret dili tercümanı için bilgi almak istiyorum.`;
  return (
    <>
      <section className="ids-pagehero">
        <div className="ids-wrap">
          <Crumbs items={[{ name: "İstanbul", path: "/istanbul" }, { name: x.name, path: districtPath(x) }]} />
          <h1>{x.name} İşaret Dili Tercümanı</h1>
          <p className="ids-lead">{c.intro}</p>
          <Cta where={`district_${x.slug}`} text={waText} />
        </div>
      </section>

      <div className="ids-wrap ids-narrow ids-article">
        <section>
          <h2>{loc} hangi işlemlerde destek veriyoruz?</h2>
          <p>{c.note}</p>
          <p>
            {loc} en sık eşlik ettiğimiz işlemler; <Link href="/noter-isaret-dili-tercumani">noterde vekaletname ve sözleşmeler</Link>,{" "}
            <Link href="/tapu-isaret-dili-tercumani">tapu müdürlüğünde alım satım</Link>,{" "}
            <Link href="/hastane-isaret-dili-tercumani">hastane muayeneleri</Link> ve{" "}
            <Link href="/resmi-kurum-isaret-dili-tercumani">banka, belediye ve SGK işlemleri</Link>. Dava ve ifade süreçleri için{" "}
            <Link href="/mahkeme-isaret-dili-tercumani">mahkeme</Link> ve{" "}
            <Link href="/emniyet-savcilik-ifade-isaret-dili-tercumani">karakol-savcılık</Link> sayfalarımıza göz atabilirsiniz.
          </p>
        </section>
        <section>
          <h2>{x.name} ve çevresi</h2>
          <p>{c.sideText}</p>
          <p>
            Komşu ilçeler:{" "}
            {x.neighbors.map((n, k) => {
              const nd = districtByName[n];
              return (
                <span key={n}>
                  {nd ? <Link href={districtPath(nd)}>{n}</Link> : n}
                  {k < x.neighbors.length - 1 ? ", " : "."}
                </span>
              );
            })}
          </p>
        </section>
        <section>
          <h2>{suffix(x.name, "da")} tercüman nasıl ayarlanır?</h2>
          <p>{c.howTo}</p>
          <p>
            Kısa görüşmeler, doktor kontrolleri veya banka aramaları için yola çıkmanıza gerek yoksa{" "}
            <Link href="/online-isaret-dili-tercumani">online görüntülü tercümanlık</Link> da {x.name} için pratik bir seçenektir.
          </p>
        </section>
      </div>

      <section className="ids-section">
        <div className="ids-wrap">
          <h2>{x.name} için tüm hizmetler</h2>
          <ServiceGrid compact />
        </div>
      </section>

      <Faq items={districtFaqs(x)} title={`${x.name}: sık sorulan sorular`} />
      <BigCta where={`district_bottom_${x.slug}`} title={`${x.name} için tercümana ulaşın`} text={waText} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: `${x.name} İşaret Dili Tercümanı`,
          serviceType: "İşaret dili tercümanlığı",
          url: abs(districtPath(x)),
          provider: { "@id": `${abs("/")}/#business` },
          areaServed: { "@type": "AdministrativeArea", name: `${x.name}, İstanbul` },
        }}
      />
    </>
  );
}
