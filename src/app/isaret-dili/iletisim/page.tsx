import { FaCheckCircle, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { Crumbs } from "@/components/isaret/blocks";
import { Cta } from "@/components/isaret/ui";
import { ISARET } from "@/lib/isaret/contact";
import { pageMeta } from "../meta";

export const metadata = pageMeta(
  "İletişim | İşaret Dili Tercümanı Randevu",
  "İşaret dili tercümanı randevusu için arayın ya da WhatsApp'tan yazın. İşlem türü, kurum, tarih ve saat bilgisiyle hızlı planlama.",
  "/iletisim",
);

export default function Iletisim() {
  return (
    <>
      <section className="ids-pagehero">
        <div className="ids-wrap">
          <Crumbs items={[{ name: "İletişim", path: "/iletisim" }]} />
          <h1>İletişim ve Randevu</h1>
          <p className="ids-lead">
            En hızlı yol telefon ya da WhatsApp. İşitme engelliyseniz WhatsApp'tan yazabilir veya görüntülü arama talep
            edebilirsiniz.
          </p>
        </div>
      </section>
      <div className="ids-wrap ids-narrow ids-article">
        <div className="ids-contact-cards">
          <a className="ids-contact-card" href={`tel:${ISARET.phone}`}>
            <FaPhoneAlt aria-hidden />
            <span>Telefon</span>
            <strong>{ISARET.phoneDisplay}</strong>
          </a>
          <a className="ids-contact-card is-wa" href={`https://wa.me/${ISARET.whatsapp}`} target="_blank" rel="noopener noreferrer">
            <FaWhatsapp aria-hidden />
            <span>WhatsApp (yazılı ve görüntülü)</span>
            <strong>{ISARET.whatsappDisplay}</strong>
          </a>
        </div>
        <section>
          <h2>Mesajınızda şunları belirtin</h2>
          <ul className="ids-check">
            {[
              "İşlemin türü (noter, duruşma, hastane, toplantı…)",
              "Kurumun adı ve ilçesi ya da online platform",
              "Tarih, saat ve tahmini süre",
              "Varsa özel isteğiniz (tercüman cinsiyeti, belge ön okuma vb.)",
            ].map((t) => (
              <li key={t}><FaCheckCircle aria-hidden /> {t}</li>
            ))}
          </ul>
          <Cta where="contact" />
        </section>
      </div>
    </>
  );
}
