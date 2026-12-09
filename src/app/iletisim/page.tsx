import type { Metadata } from "next";
import { BUSINESS } from "@/lib/business";
import { DirectionsButton, HoursTable, MapEmbed } from "@/components/MapEmbed";
import WhatsAppCta, { WhatsAppNote } from "@/components/WhatsAppCta";
import { whatsappNumber } from "@/lib/whatsapp";
import SceneHeading from "@/components/motion/SceneHeading";
import Reveal from "@/components/motion/Reveal";
import RevealGroup from "@/components/motion/RevealGroup";

export const metadata: Metadata = {
  title: "İletişim",
  description:
    "Cep İstasyonu adresi, çalışma saatleri ve harita. Kazım Karabekir Cd. (Sevgi Yolu) No:6, Efeler / Aydın.",
};

export default function IletisimPage() {
  return (
    <main id="icerik" className="container-x py-12 sm:py-16">
      <Reveal>
        <p className="text-sm font-semibold uppercase tracking-wider text-brand">İletişim</p>
      </Reveal>
      <SceneHeading
        as="h1"
        text="Bize ulaşın"
        effect="mask"
        className="mt-2 text-3xl font-extrabold tracking-[-0.02em] sm:text-4xl"
      />
      <Reveal delay={0.1}>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
          Mağazamıza uğrayın, WhatsApp&apos;tan yazın veya sosyal hesaplarımızdan takip edin.
        </p>
      </Reveal>

      <RevealGroup className="mt-10 grid gap-6 lg:grid-cols-3" effect="up" stagger={0.1}>
        {/* Adres kartı */}
        <div className="card p-6">
          <h2 className="text-base font-bold text-ink">Adres</h2>
          <address className="mt-3 text-sm not-italic leading-relaxed text-muted">
            {BUSINESS.address}
          </address>
          <p className="mt-4 rounded-xl bg-surface2 px-3 py-2.5 text-xs leading-relaxed text-muted">
            <span className="font-semibold text-ink">Tarif:</span> {BUSINESS.directions}
          </p>
          <div className="mt-5">
            <DirectionsButton className="w-full" />
          </div>
        </div>

        {/* Çalışma saatleri */}
        <div className="card p-6">
          <h2 className="text-base font-bold text-ink">Çalışma saatleri</h2>
          <div className="mt-3">
            <HoursTable />
          </div>
          <p className="mt-4 text-xs text-muted">Pazar günleri kapalıyız.</p>
        </div>

        {/* Telefon & WhatsApp */}
        <div className="card p-6">
          <h2 className="text-base font-bold text-ink">Telefon &amp; WhatsApp</h2>
          {(() => {
            const wa = whatsappNumber();
            if (wa.length < 10) {
              return (
                <p className="mt-3 text-sm text-muted">Telefon numarası yakında eklenecek.</p>
              );
            }
            //90XXXXXXXXXX → 05XX XXX XX XX
            const local = wa.startsWith("90") && wa.length >= 12 ? `0${wa.slice(2)}` : wa;
            const formatted = local.replace(/^(\d{4})(\d{3})(\d{2})(\d{2})$/, "$1 $2 $3 $4");
            return (
              <a
                href={`tel:+${wa}`}
                className="mt-3 block text-lg font-bold tracking-[-0.01em] text-ink transition-colors hover:text-brand"
              >
                {formatted}
              </a>
            );
          })()}
          <div className="mt-4">
            <WhatsAppCta className="w-full" label="WhatsApp'tan Yaz" />
            <WhatsAppNote className="mt-3" />
          </div>

          <h3 className="mt-6 text-sm font-bold text-ink">Sosyal</h3>
          <ul className="mt-3 space-y-2">
            {BUSINESS.socials.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
                >
                  {s.label} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </RevealGroup>

      {/* Harita */}
      <section className="mt-8" aria-labelledby="harita">
        <SceneHeading
          id="harita"
          as="h2"
          text="Harita"
          effect="mask"
          className="text-xl font-bold tracking-[-0.02em]"
        />
        <Reveal className="card mt-4 h-[340px] overflow-hidden p-2 sm:h-[440px]" effect="wipe">
          <MapEmbed />
        </Reveal>
        <div className="mt-4">
          <DirectionsButton />
        </div>
      </section>
    </main>
  );
}
