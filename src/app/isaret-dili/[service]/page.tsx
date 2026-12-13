import Link from "next/link";
import { notFound } from "next/navigation";
import { FaCheckCircle } from "react-icons/fa";
import JsonLd from "@/components/JsonLd";
import { abs, BigCta, Crumbs, DistrictCloud, Faq } from "@/components/isaret/blocks";
import { Cta, ServiceIcon } from "@/components/isaret/ui";
import { serviceBySlug, services } from "@/lib/isaret/services";
import { pageMeta } from "../meta";

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ service: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ service: string }> }) {
  const s = serviceBySlug[(await params).service];
  if (!s) return {};
  return pageMeta(s.metaTitle, s.metaDesc, `/${s.slug}`);
}

export default async function ServicePage({ params }: { params: Promise<{ service: string }> }) {
  const s = serviceBySlug[(await params).service];
  if (!s) notFound();
  const waText = `Merhaba, ${s.nav.toLocaleLowerCase("tr")} için işaret dili tercümanı hakkında bilgi almak istiyorum.`;
  return (
    <>
      <section className="ids-pagehero">
        <div className="ids-wrap">
          <Crumbs items={[{ name: "Hizmetler", path: "/hizmetler" }, { name: s.nav, path: `/${s.slug}` }]} />
          <div className="ids-pagehero-in">
            <span className="ids-pagehero-icon"><ServiceIcon name={s.icon} /></span>
            <div>
              <h1>{s.title}</h1>
              <p className="ids-lead">{s.lead}</p>
              <Cta where={`service_${s.slug}`} text={waText} />
            </div>
          </div>
        </div>
      </section>

      <div className="ids-wrap ids-article-grid">
        <article className="ids-article">
          {s.sections.map((sec) => (
            <section key={sec.h}>
              <h2>{sec.h}</h2>
              {sec.p?.map((p) => <p key={p.slice(0, 30)}>{p}</p>)}
              {sec.list && (
                <ul className="ids-check">
                  {sec.list.map((li) => (
                    <li key={li}><FaCheckCircle aria-hidden /> {li}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          <section>
            <h2>Randevu için hazırlamanız gerekenler</h2>
            <ul className="ids-check">
              {s.bring.map((li) => (
                <li key={li}><FaCheckCircle aria-hidden /> {li}</li>
              ))}
            </ul>
          </section>
        </article>
        <aside className="ids-aside">
          <div className="ids-aside-box">
            <p className="ids-aside-h">Hızlı randevu</p>
            <p>Tarih, saat ve kurumu yazın; uygunluğu hemen bildirelim.</p>
            <Cta where={`aside_${s.slug}`} text={waText} />
          </div>
          <div className="ids-aside-box">
            <p className="ids-aside-h">İlgili hizmetler</p>
            <ul>
              {s.related.map((r) => (
                <li key={r}><Link href={`/${r}`}>{serviceBySlug[r].nav}</Link></li>
              ))}
              <li><Link href="/hizmetler">Tüm hizmetler</Link></li>
            </ul>
          </div>
        </aside>
      </div>

      <Faq items={s.faqs} title={`${s.nav}: sık sorulan sorular`} />

      <section className="ids-section">
        <div className="ids-wrap">
          <h2>İstanbul'un her ilçesinde</h2>
          <p className="ids-sub">Yüz yüze tercümanlık için ilçenizi seçin. İstanbul dışındaysanız <Link href="/online-isaret-dili-tercumani">online tercümanlık</Link> seçeneğine bakın.</p>
          <DistrictCloud />
        </div>
      </section>

      <BigCta where={`service_bottom_${s.slug}`} text={waText} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.title,
          serviceType: "İşaret dili tercümanlığı",
          description: s.metaDesc,
          url: abs(`/${s.slug}`),
          provider: { "@id": `${abs("/")}/#business` },
          areaServed: [{ "@type": "City", name: "İstanbul" }, { "@type": "Country", name: "Türkiye" }],
        }}
      />
    </>
  );
}
