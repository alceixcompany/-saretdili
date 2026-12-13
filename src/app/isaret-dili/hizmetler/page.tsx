import { BigCta, Crumbs, ServiceGrid } from "@/components/isaret/blocks";
import { pageMeta } from "../meta";

export const metadata = pageMeta(
  "İşaret Dili Tercümanlığı Hizmetleri | Noter, Mahkeme, Sağlık",
  "Noter, tapu, mahkeme, karakol, hastane, resmi kurum, etkinlik, eğitim ve online görüşmeler için yeminli işaret dili tercümanlığı hizmetlerimiz.",
  "/hizmetler",
);

export default function Hizmetler() {
  return (
    <>
      <section className="ids-pagehero">
        <div className="ids-wrap">
          <Crumbs items={[{ name: "Hizmetler", path: "/hizmetler" }]} />
          <h1>İşaret Dili Tercümanlığı Hizmetleri</h1>
          <p className="ids-lead">
            Resmi işlemlerden sağlık görüşmelerine, duruşmalardan iş toplantılarına kadar hayatın her alanında Türk İşaret
            Dili tercümanlığı. İhtiyacınıza uygun hizmeti seçin; süreç, belgeler ve sık sorulan sorular ilgili sayfada.
          </p>
        </div>
      </section>
      <section className="ids-section">
        <div className="ids-wrap">
          <ServiceGrid />
        </div>
      </section>
      <BigCta where="services_bottom" />
    </>
  );
}
