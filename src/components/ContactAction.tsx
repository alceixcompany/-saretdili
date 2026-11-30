"use client";

import { LocalizedLink, useLanguage } from "@/components/LanguageProvider";
import { useSiteConfig } from "@/components/SiteProvider";
import { whatsAppUrl } from "@/lib/contact-links";
import { FaWhatsapp } from "react-icons/fa";
import { FiArrowUpRight, FiMessageCircle } from "react-icons/fi";

export default function ContactAction({
  className,
  label,
  floating = false,
  onClick,
}: {
  className: string;
  label: string;
  floating?: boolean;
  onClick?: () => void;
}) {
  const site = useSiteConfig();
  const { t } = useLanguage();
  const Icon = site.isEleEleDomain ? FaWhatsapp : floating ? FiMessageCircle : FiArrowUpRight;
  const text = t(label);
  const icon = <Icon aria-hidden="true" />;
  const content = floating ? <>{icon}<span>{text}</span></> : <>{text}{icon}</>;

  if (site.isEleEleDomain) {
    return (
      <a
        href={whatsAppUrl(site.whatsapp)}
        className={className}
        aria-label={`${text} · WhatsApp`}
        onClick={onClick}
        target="_blank"
        rel="noopener noreferrer"
      >
        {content}
      </a>
    );
  }

  return (
    <LocalizedLink
      href="/iletisim"
      className={className}
      aria-label={floating ? "Yazılı iletişim ve randevu talebi" : undefined}
      onClick={onClick}
    >
      {content}
    </LocalizedLink>
  );
}
