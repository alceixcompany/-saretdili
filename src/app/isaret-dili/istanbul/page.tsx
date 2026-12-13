import Link from "next/link";
import { BigCta, Crumbs } from "@/components/isaret/blocks";
import { districts, districtPath } from "@/lib/isaret/districts";
import { pageMeta } from "../meta";

export const metadata = pageMeta(
  "İstanbul İşaret Dili Tercümanı | 39 İlçede Yüz Yüze",
  "İstanbul'un Avrupa ve Anadolu yakasındaki 39 ilçesinde noter, mahkeme, hastane ve resmi işlemler için yeminli işaret dili tercümanı.",
  "/istanbul",
);

export default function Istanbul() {
  const side = (s: "avrupa" | "anadolu") => districts.filter((x) => x.side === s);
  return (
    <>
      <section className="ids-pagehero">
        <div className="ids-wrap">
          <Crumbs items={[{ name: "İstanbul", path: "/istanbul" }]} />
          <h1>İstanbul'da İşaret Dili Tercümanı</h1>
          <p className="ids-lead">
            İstanbul'un 39 ilçesindeki noterliklere, adliyelere, hastanelere, tapu müdürlüklerine ve resmi kurumlara
            randevu saatinde geliyoruz. İlçenizi seçerek o bölgeye özel bilgilere ulaşabilirsiniz.
          </p>
        </div>
      </section>
      {(["avrupa", "anadolu"] as const).map((s) => (
        <section className="ids-section" key={s}>
          <div className="ids-wrap">
            <h2>{s === "avrupa" ? "Avrupa Yakası" : "Anadolu Yakası"} ({side(s).length} ilçe)</h2>
            <div className="ids-district-list">
              {side(s).map((x) => (
                <Link key={x.slug} href={districtPath(x)}>
                  <strong>{x.name}</strong>
                  <span>İşaret dili tercümanı →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}
      <BigCta where="istanbul_bottom" />
    </>
  );
}
