import Link from "next/link";
import { BigCta, Crumbs } from "@/components/isaret/blocks";
import { pageMeta } from "../meta";

export const metadata = pageMeta(
  "Hakkımızda | Yeminli İşaret Dili Tercümanı",
  "İşaret Dili Tercüman: yeminli ve bilirkişi kimlikli Türk İşaret Dili tercümanlığı. İstanbul'da yüz yüze, Türkiye genelinde online hizmet.",
  "/hakkimizda",
);

export default function Hakkimizda() {
  return (
    <>
      <section className="ids-pagehero">
        <div className="ids-wrap">
          <Crumbs items={[{ name: "Hakkımızda", path: "/hakkimizda" }]} />
          <h1>Hakkımızda</h1>
          <p className="ids-lead">
            İşaret Dili Tercüman, işitme engelli bireylerin ve onlarla iletişim kuran kurumların ihtiyaç duyduğu Türk İşaret
            Dili tercümanlığına odaklanan bir hizmettir. El Ele Tercümanlık güvencesiyle çalışıyoruz.
          </p>
        </div>
      </section>
      <div className="ids-wrap ids-narrow ids-article">
        <section>
          <h2>Yalnızca işaret dili</h2>
          <p>
            Bu sitede yalnızca işaret dili tercümanlığını anlatıyoruz, çünkü bu alan kendi uzmanlığını gerektirir. Bir noter
            işleminde, bir duruşmada ya da bir ameliyat öncesi bilgilendirmede doğru aktarılmayan tek bir cümle, sonuçları
            olan bir yanlış anlamaya dönüşebilir.
          </p>
        </section>
        <section>
          <h2>Yeminli ve bilirkişi kimlikli</h2>
          <p>
            Tercümanımız yeminlidir ve bilirkişi kimliğine sahiptir. Bu sayede noter ve tapu işlemlerinde kimliği işleme
            yazılabilen, yargı süreçlerinde ise usule ve tarafsızlık yükümlülüğüne hâkim bir tercümanla çalışırsınız.
          </p>
        </section>
        <section>
          <h2>Nasıl çalışırız?</h2>
          <ul>
            <li>Ücret ve kapsam randevu kesinleşmeden önce açıkça paylaşılır.</li>
            <li>Kurumun tercüman ve tanık koşulları işlem öncesinde teyit edilir.</li>
            <li>Görüşmelerde öğrenilen bilgiler gizli tutulur, kayıt alınmaz.</li>
            <li>Tercüman taraf tutmaz; söyleneni eksiksiz ve değiştirmeden aktarır.</li>
          </ul>
        </section>
        <section>
          <h2>Nerede hizmet veriyoruz?</h2>
          <p>
            <Link href="/istanbul">İstanbul'un 39 ilçesinde</Link> yüz yüze, Türkiye'nin her ilinden ise{" "}
            <Link href="/online-isaret-dili-tercumani">online görüntülü bağlantıyla</Link> hizmet veriyoruz.
          </p>
        </section>
      </div>
      <BigCta where="about_bottom" />
    </>
  );
}
