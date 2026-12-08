export const BUSINESS = {
  name: "Cep İstasyonu",
  legalName: "Cep İstasyonu (Yegen GSM)",
  area: "Aydın / Efeler",
  address:
    "Hasanefendi - Ramazan Paşa Mah., Kazım Karabekir Cd. (Sevgi Yolu) No:6, 09100 Efeler / Aydın",
  directions: "Karadeniz Pidebank ile Harbiye Döner arasında.",
  ratingLabel: "Google'da 4,9 ★ · 593 yorum",
  ratingValue: "4.9",
  reviewCount: "593",
  socials: [
    { label: "Instagram", href: "https://instagram.com/cepistasyonu" },
    { label: "Instagram (Teknik)", href: "https://instagram.com/cepistasyonuteknik" },
    { label: "YouTube", href: "https://youtube.com/@cepistasyonu" },
    { label: "Sahibinden", href: "https://cepistasyonu1.sahibinden.com" },
  ],
  hours: [
    { day: "Pazartesi", time: "09:00 – 21:00", closed: false },
    { day: "Salı", time: "09:00 – 21:00", closed: false },
    { day: "Çarşamba", time: "09:00 – 20:30", closed: false },
    { day: "Perşembe", time: "09:00 – 00:00", closed: false },
    { day: "Cuma", time: "09:00 – 21:00", closed: false },
    { day: "Cumartesi", time: "09:00 – 20:30", closed: false },
    { day: "Pazar", time: "Kapalı", closed: true },
  ],
} as const;

const query = encodeURIComponent(`${BUSINESS.name}, ${BUSINESS.address}`);

export const MAP_EMBED = `https://www.google.com/maps?q=${query}&output=embed`;
export const MAP_DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  BUSINESS.address,
)}`;
