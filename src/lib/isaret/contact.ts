export const ISARET = {
  brand: "İşaret Dili Tercüman",
  tagline: "El Ele Tercümanlık güvencesiyle",
  url: "https://isaretdilitercuman.com",
  phone: "+905346420476",
  phoneDisplay: "0534 642 04 76",
  whatsapp: "905451892665",
  whatsappDisplay: "0545 189 26 65",
  waText: "Merhaba, işaret dili tercümanı için bilgi almak istiyorum.",
} as const;

export function waLink(text: string = ISARET.waText) {
  return `https://wa.me/${ISARET.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const telLink = `tel:${ISARET.phone}`;
