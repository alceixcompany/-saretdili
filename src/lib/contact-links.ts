export function whatsAppUrl(phone: string) {
  return `https://wa.me/${phone.replace(/\D/g, "")}`;
}

const beyVipAddress = "Zafer Mah. Adile Naşit Sok. No:60N, 34513 Esenyurt/İstanbul";
const beyVipQuery = encodeURIComponent(
  `Esenyurt Beyvip Translation / Yeminli Tercüman, ${beyVipAddress}`,
);
const beyVipPlaceId = "ChIJuznPnGWhyhQRrRiHCm_xecw";

export const beyVipOffice = {
  name: "BeyVIP Translation",
  address: beyVipAddress,
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${beyVipQuery}&query_place_id=${beyVipPlaceId}`,
  embedUrl: `https://www.google.com/maps?q=${beyVipQuery}&output=embed`,
};
