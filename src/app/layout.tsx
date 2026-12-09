import type { Metadata, Viewport } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/700.css";
import "@fontsource/inter/800.css";
import "./globals.css";
import { BUSINESS, MAP_EMBED } from "@/lib/business";
import { whatsappNumber } from "@/lib/whatsapp";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsAppBar from "@/components/FloatingWhatsAppBar";

export const metadata: Metadata = {
  metadataBase: new URL("https://cepistasyonu.com.tr"),
  title: {
    default: "Cep İstasyonu — Telefon, Aksesuar & Teknik Servis | Aydın / Efeler",
    template: "%s | Cep İstasyonu",
  },
  description:
    "Aydın Efeler'de sıfır ve ikinci el telefonlar, yenilenmiş cihazlar, aksesuar ve garantili teknik servis. Sevgi Yolu'nda, Google'da 4,9 puanlı mağaza.",
  openGraph: {
    title: "Cep İstasyonu — Telefonunuz için doğru adres.",
    description:
      "Sıfır ve ikinci el telefonlar, yenilenmiş cihazlar, aksesuar ve garantili teknik servis. Aydın / Efeler, Sevgi Yolu.",
    locale: "tr_TR",
    type: "website",
    images: [{ url: "/logo-full.png", width: 1063, height: 919, alt: "Cep İstasyonu logosu" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0C0E",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: BUSINESS.legalName,
  description:
    "Sıfır ve ikinci el telefonlar, yenilenmiş cihazlar, aksesuar ve garantili teknik servis.",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Hasanefendi - Ramazan Paşa Mah., Kazım Karabekir Cd. (Sevgi Yolu) No:6",
    addressLocality: "Efeler",
    addressRegion: "Aydın",
    postalCode: "09100",
    addressCountry: "TR",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: BUSINESS.ratingValue,
    reviewCount: BUSINESS.reviewCount,
    bestRating: "5",
  },
  image: "/logo-full.png",
  url: "https://cepistasyonu.com.tr",
  // Numara yalnızca ortam değişkeni tanımlıysa eklenir (uydurma numara yok)
  ...(whatsappNumber() ? { telephone: `+${whatsappNumber()}` } : {}),
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday"], opens: "09:00", closes: "21:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Wednesday", opens: "09:00", closes: "20:30" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Thursday", opens: "09:00", closes: "00:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Friday", opens: "09:00", closes: "21:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "09:00", closes: "20:30" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body className="flex min-h-screen flex-col">
        {/* Hareket motoru: gsap + ScrollTrigger (npm bundle, CDN değil) */}
        <style
          dangerouslySetInnerHTML={{
            __html: `
/* Animasyon altyapisi: gsap + ScrollTrigger (Next.js icinde npm bundle) */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#icerik"
          className="skip-link sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-brand focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
        >
          İçeriğe atla
        </a>
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
        <FloatingWhatsAppBar />
      </body>
    </html>
  );
}
