import Link from "next/link";
import { FaCheck, FaClipboardList, FaComments, FaHandshake, FaLaptop, FaMapMarkedAlt } from "react-icons/fa";
import { BigCta, DistrictCloud, Faq, ServiceGrid } from "@/components/isaret/blocks";
import { Cta } from "@/components/isaret/ui";
import { homeFaqs } from "@/lib/isaret/services";
import { pageMeta } from "./meta";

export const metadata = pageMeta(
  "İşaret Dili Tercümanı | Yeminli, İstanbul ve Online",
  "Yeminli ve bilirkişi kimlikli işaret dili tercümanı. Noter, mahkeme, tapu, hastane ve resmi işlemler için İstanbul'da yüz yüze, Türkiye geneli online destek.",
  "/",
);

export default function Home() {
  return (
    <>
      <section className="ids-hero">
        <div className="ids-wrap ids-hero-in">
          <div>
            <p className="ids-kicker">Yeminli · Bilirkişi kimlikli · İstanbul ve online</p>
            <h1>
              İşaret Dili Tercümanı{" "}
              <span>Noterde, mahkemede, hastanede yanınızda</span>
            </h1>
            <p className="ids-lead">
              Türk İşaret Dili ile kendinizi eksiksiz anlatın, size söyleneni tam olarak anlayın. Noter, tapu, mahkeme,
              hastane ve resmi kurumlardaki işlemleriniz için İstanbul'un 39 ilçesinde yüz yüze, Türkiye'nin her
              yerinden online tercümanlık.
            </p>
            <Cta where="hero" />
            <ul className="ids-trust">
              <li><FaCheck aria-hidden /> Yeminli tercüman</li>
              <li><FaCheck aria-hidden /> Bilirkişi kimliği</li>
              <li><FaCheck aria-hidden /> Ücret önceden netleşir</li>
            </ul>
          </div>
          <div className="ids-hero-card" aria-hidden>
            <p className="ids-hero-card-h">En sık talep edilenler</p>
            <ol>
              <li>Noterde vekaletname ve satış vaadi</li>
              <li>Duruşma ve avukat görüşmesi</li>
              <li>Tapuda alım satım</li>
              <li>Hastane muayenesi ve onam</li>
              <li>Online görüntülü görüşme</li>
            </ol>
          </div>
        </div>
      </section>

      <section className="ids-section" aria-labelledby="hizmetler">
        <div className="ids-wrap">
          <h2 id="hizmetler">İşaret dili tercümanına hangi durumlarda ihtiyaç duyarsınız?</h2>
          <p className="ids-sub">
            Her hizmetin kendi sayfasında süreci, gerekli belgeleri ve sık sorulan soruları bulabilirsiniz.
          </p>
          <ServiceGrid />
        </div>
      </section>

      <section className="ids-section ids-band" aria-labelledby="hukuk">
        <div className="ids-wrap ids-two">
          <div>
            <h2 id="hukuk">Resmi işlemde tercüman bir tercih değil, çoğu zaman şarttır</h2>
            <p>
              Noterlik Kanunu'nun 73. maddesine göre işitme veya konuşma engelli kişinin yazı ile anlaşma imkânı da
              yoksa noter işleminde iki tanık ve yeminli bir tercüman bulundurulur. Tapu müdürlüğündeki resmi senetlerde
              de benzer bir kural uygulanır.
            </p>
            <p>
              Ceza Muhakemesi Kanunu'nun 202. maddesi ise engelli sanık ve mağdura duruşmadaki esaslı noktaların
              anlayabilecekleri biçimde anlatılmasını öngörür; bu kural soruşturma aşamasındaki ifadeler için de
              geçerlidir.
            </p>
            <p>
              Tercümanımız yeminli ve bilirkişi kimliğine sahip olduğu için bu süreçlerde kimliği işleme yazılabilen,
              usule hâkim bir tercümanla çalışırsınız.
            </p>
            <div className="ids-links">
              <Link href="/noter-isaret-dili-tercumani">Noter işlemleri →</Link>
              <Link href="/mahkeme-isaret-dili-tercumani">Mahkeme ve duruşma →</Link>
              <Link href="/bilirkisi-isaret-dili-tercumani">Bilirkişi tercüman →</Link>
            </div>
          </div>
          <div className="ids-steps">
            <h3>Nasıl çalışıyoruz?</h3>
            <div className="ids-step">
              <span><FaComments aria-hidden /></span>
              <div>
                <strong>1. Bize ulaşın</strong>
                <p>Arayın ya da WhatsApp'tan yazın: işlem, kurum, tarih ve saat.</p>
              </div>
            </div>
            <div className="ids-step">
              <span><FaClipboardList aria-hidden /></span>
              <div>
                <strong>2. Birlikte planlayalım</strong>
                <p>Kurumun tercüman ve tanık koşullarını teyit edip ücreti önceden paylaşalım.</p>
              </div>
            </div>
            <div className="ids-step">
              <span><FaHandshake aria-hidden /></span>
              <div>
                <strong>3. İşlem günü yanınızdayız</strong>
                <p>Belirlenen saatte kurumda buluşur, işlem bitene kadar eşlik ederiz.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ids-section" aria-labelledby="online">
        <div className="ids-wrap ids-two">
          <div className="ids-feature">
            <FaLaptop aria-hidden />
            <h2 id="online">Türkiye'nin her yerinden online işaret dili tercümanı</h2>
            <p>
              İstanbul dışında olsanız da tercümana ulaşmak için yol gitmenize gerek yok. Zoom, Teams, Google Meet veya
              WhatsApp görüntülü aramayla doktor kontrolü, iş görüşmesi, banka ya da avukat görüşmesi için online
              tercümanlık yapıyoruz.
            </p>
            <Link className="ids-text-link" href="/online-isaret-dili-tercumani">Online tercümanlık nasıl işler? →</Link>
          </div>
          <div className="ids-feature">
            <FaMapMarkedAlt aria-hidden />
            <h2>İstanbul'un 39 ilçesinde yüz yüze</h2>
            <p>
              Avrupa ve Anadolu yakasındaki noterliklere, adliyelere, hastanelere ve resmi kurumlara randevu saatinde
              geliyoruz. İlçenizi seçin, o ilçedeki hizmet bilgilerine ulaşın.
            </p>
            <DistrictCloud />
          </div>
        </div>
      </section>

      <Faq items={homeFaqs} />
      <BigCta where="home_bottom" />
    </>
  );
}
