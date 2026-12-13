import type { Metadata } from "next";
import ServiceForm from "@/components/ServiceForm";
import WhatsAppCta from "@/components/WhatsAppCta";
import SceneHeading from "@/components/motion/SceneHeading";
import Reveal from "@/components/motion/Reveal";
import RevealGroup from "@/components/motion/RevealGroup";

export const metadata: Metadata = {
  title: "Aksesuar & Teknik Servis",
  description:
    "Kılıf, ekran koruyucu veya tamir talebi oluşturun; WhatsApp mesajınız otomatik hazırlansın.",
};

const SERVICE_CARDS = [
  {
    title: "Ekran değişimi",
    note: "Kırık veya çatlak ekranlar; dayanıklı, dokunmatiği tam çalışan değişim.",
  },
  {
    title: "Deji batarya",
    note: "Pili çabuk biten cihazlara Deji batarya — 1 yıl garantili.",
  },
  {
    title: "Şarj soketi",
    note: "Şarj almıyor, gevşek oturuyor veya temassızlık varsa soket değişimi.",
  },
  {
    title: "Hoparlör",
    note: "Ses gelmiyor, kısılıyor veya cızırtı varsa hoparlör onarımı.",
  },
  {
    title: "Telefonlar arası veri aktarımı",
    note: "Rehber, fotoğraf ve uygulamaları yeni cihazınıza güvenle taşıyoruz.",
  },
];

export default function AksesuarTamirPage() {
  return (
    <main id="icerik" className="container-x py-12 sm:py-16">
      <div className="max-w-3xl">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-wider text-brand">
            Hizmet talebi
          </p>
        </Reveal>
        <SceneHeading
          as="h1"
          text="Aksesuar & Teknik Servis Talebi"
          effect="mask"
          className="mt-2 text-3xl font-extrabold tracking-[-0.02em] sm:text-4xl"
        />
        <Reveal delay={0.12}>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Kılıf, ekran koruyucu veya tamir mi lazım? Cihaz modelinizi ve ihtiyacınızı
            seçin/yazın; WhatsApp mesajınız sizin için otomatik hazırlansın, siz sadece
            gönderin.
          </p>
        </Reveal>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-5 lg:gap-10">
        <div className="lg:col-span-3">
          <Reveal effect="up" duration={0.9}>
            <ServiceForm />
          </Reveal>
        </div>

        <aside className="lg:col-span-2">
          <Reveal delay={0.12} className="card p-6">
            <h2 className="text-base font-bold text-ink">Hızlı iletişim</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Formu doldurmak istemiyor musunuz? Doğrudan yazın; model ve ihtiyacınızı
              belirtmeniz yeterli.
            </p>
            <div className="mt-4">
              <WhatsAppCta className="w-full" label="WhatsApp'tan Yaz" />
            </div>
            <p className="mt-3 text-xs text-muted">
              Mağaza: Kazım Karabekir Cd. (Sevgi Yolu) No:6, Efeler / Aydın
            </p>
          </Reveal>
        </aside>
      </div>

      <section className="mt-16" aria-labelledby="hizmetler">
        <SceneHeading
          id="hizmetler"
          as="h2"
          text="Sunduğumuz hizmetler"
          effect="mask"
          className="text-2xl font-extrabold tracking-[-0.02em] sm:text-3xl"
        />
        <RevealGroup
          className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
          effect="wipe"
          stagger={0.08}
        >
          {SERVICE_CARDS.map((s) => (
            <div key={s.title} className="card card-hover p-5">
              <h3 className="text-base font-bold tracking-[-0.01em] text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.note}</p>
            </div>
          ))}
        </RevealGroup>
      </section>
    </main>
  );
}
