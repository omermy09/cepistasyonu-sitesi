import type { Metadata } from "next";
import { BUSINESS } from "@/lib/business";
import { DirectionsButton, HoursTable, MapEmbed } from "@/components/MapEmbed";
import WhatsAppCta, { WhatsAppNote } from "@/components/WhatsAppCta";

export const metadata: Metadata = {
  title: "İletişim",
  description:
    "Cep İstasyonu adresi, çalışma saatleri ve harita. Kazım Karabekir Cd. (Sevgi Yolu) No:6, Efeler / Aydın.",
};

export default function IletisimPage() {
  return (
    <main id="icerik" className="container-x py-12 sm:py-16">
      <p className="text-sm font-semibold uppercase tracking-wider text-brand">İletişim</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.02em] sm:text-4xl">
        Bize ulaşın
      </h1>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
        Mağazamıza uğrayın, WhatsApp&apos;tan yazın veya sosyal hesaplarımızdan takip edin.
      </p>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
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
          <p className="mt-3 text-sm text-muted">Telefon numarası yakında eklenecek.</p>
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
      </div>

      {/* Harita */}
      <section className="mt-8" aria-labelledby="harita">
        <h2 id="harita" className="text-xl font-bold tracking-[-0.02em]">
          Harita
        </h2>
        <div className="card mt-4 h-[340px] overflow-hidden p-2 sm:h-[440px]">
          <MapEmbed />
        </div>
        <div className="mt-4">
          <DirectionsButton />
        </div>
      </section>
    </main>
  );
}
