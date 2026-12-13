"use client";

import Link from "next/link";
import { useState } from "react";
import {
  FaBalanceScale,
  FaBars,
  FaBuilding,
  FaChalkboardTeacher,
  FaFileSignature,
  FaGavel,
  FaHome,
  FaHospital,
  FaMicrophoneAlt,
  FaPhoneAlt,
  FaSignLanguage,
  FaStamp,
  FaTimes,
  FaUserShield,
  FaVideo,
  FaWhatsapp,
} from "react-icons/fa";
import { ISARET, telLink, waLink } from "@/lib/isaret/contact";
import type { IconKey } from "@/lib/isaret/services";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

function track(event: string, where: string) {
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event, cta_location: where });
  } catch {}
}

const ICONS: Record<IconKey, React.ComponentType<{ "aria-hidden"?: boolean }>> = {
  noter: FaStamp,
  mahkeme: FaGavel,
  bilirkisi: FaBalanceScale,
  ifade: FaUserShield,
  tapu: FaHome,
  hastane: FaHospital,
  online: FaVideo,
  resmi: FaBuilding,
  etkinlik: FaMicrophoneAlt,
  egitim: FaChalkboardTeacher,
  yeminli: FaFileSignature,
};

export function ServiceIcon({ name }: { name: IconKey }) {
  const I = ICONS[name];
  return <I aria-hidden />;
}

export function CallButton({ where, label = "Hemen Ara", className = "ids-btn ids-btn-call" }: { where: string; label?: string; className?: string }) {
  return (
    <a href={telLink} className={className} onClick={() => track("ids_call_click", where)}>
      <FaPhoneAlt aria-hidden /> <span>{label}</span>
    </a>
  );
}

export function WhatsAppButton({
  where,
  label = "WhatsApp'tan Yaz",
  text,
  className = "ids-btn ids-btn-wa",
}: {
  where: string;
  label?: string;
  text?: string;
  className?: string;
}) {
  return (
    <a
      href={waLink(text)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => track("ids_whatsapp_click", where)}
    >
      <FaWhatsapp aria-hidden /> <span>{label}</span>
    </a>
  );
}

export function Cta({ where, text }: { where: string; text?: string }) {
  return (
    <div className="ids-cta-row">
      <CallButton where={where} />
      <WhatsAppButton where={where} text={text} />
    </div>
  );
}

const NAV = [
  { href: "/hizmetler", label: "Hizmetler" },
  { href: "/noter-isaret-dili-tercumani", label: "Noter" },
  { href: "/mahkeme-isaret-dili-tercumani", label: "Mahkeme" },
  { href: "/online-isaret-dili-tercumani", label: "Online" },
  { href: "/istanbul", label: "İlçeler" },
  { href: "/iletisim", label: "İletişim" },
];

export function Logo() {
  return (
    <Link href="/" className="ids-logo" aria-label={`${ISARET.brand} ana sayfa`}>
      <span className="ids-logo-mark">
        <FaSignLanguage aria-hidden />
      </span>
      <span className="ids-logo-text">
        <strong>İşaret Dili</strong> Tercüman
        <small>{ISARET.tagline}</small>
      </span>
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="ids-header">
      <div className="ids-wrap ids-header-in">
        <Logo />
        <nav className={`ids-nav ${open ? "is-open" : ""}`} aria-label="Ana menü">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="ids-header-cta">
          <a href={telLink} className="ids-header-phone" onClick={() => track("ids_call_click", "header")}>
            <FaPhoneAlt aria-hidden />
            <span>{ISARET.phoneDisplay}</span>
          </a>
          <button
            type="button"
            className="ids-burger"
            aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <FaTimes aria-hidden /> : <FaBars aria-hidden />}
          </button>
        </div>
      </div>
    </header>
  );
}

export function MobileBar() {
  return (
    <div className="ids-mobilebar" role="region" aria-label="Hızlı iletişim">
      <CallButton where="mobile_bar" label="Ara" className="ids-mb ids-mb-call" />
      <WhatsAppButton where="mobile_bar" label="WhatsApp" className="ids-mb ids-mb-wa" />
    </div>
  );
}
