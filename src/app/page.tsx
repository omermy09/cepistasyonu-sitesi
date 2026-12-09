import Link from "next/link";
import { getProducts } from "@/lib/products";
import { BUSINESS } from "@/lib/business";
import WhatsAppCta from "@/components/WhatsAppCta";
import { DirectionsButton, HoursTable, MapEmbed } from "@/components/MapEmbed";
import CategoryCards from "@/components/CategoryCards";
import HeroScene from "@/components/motion/HeroScene";
import ProductStory from "@/components/motion/ProductStory";
import SceneHeading from "@/components/motion/SceneHeading";
import Reveal from "@/components/motion/Reveal";
import RevealGroup from "@/components/motion/RevealGroup";
import Parallax from "@/components/motion/Parallax";
import ProductCard from "@/components/ProductCard";

export const dynamic = "force-dynamic";

const TRUST = [
  { title: "Aynı gün servis", note: "Çoğu onarım aynı gün biter" },
  { title: "4,9/5 Google puanı", note: "593 yorumdan oluşan puan" },
  { title: "15 yıllık deneyim", note: "Sevgi Yolu'nda köklü mağaza" },
];

const SERVICES = [
  { title: "Ekran değişimi", note: "Kırık, çatlak ekranlarda orijinal kalite" },
  { title: "Batarya değişimi", note: "Deji batarya — 1 yıl garantili" },
  { title: "Şarj soketi", note: "Şarj olmuyor, gevşek bağlantı sorunları" },
  { title: "Hoparlör", note: "Ses gelmiyor, kısılma, cızırtı" },
  { title: "Veri aktarımı", note: "Telefonlar arası rehber, fotoğraf taşıma" },
  { title: "Kılıf & ekran koruyucu", note: "Cihazınıza uygun aksesuar seçimi" },
];

export default function HomePage() {
  const products = getProducts();
  const featured = products.filter((p) => p.featured).slice(0, 6);
  const featuredFallback = featured.length >= 4 ? featured : products.slice(0, 6);
  const storyProducts = featuredFallback.slice(0, 3);
  const carouselProducts = products.filter((p) => p.featured).slice(0, 9);

  return (
    <main id="icerik">
      {/* HERO — sahneli, pin'li (epic-design); sağda orbital karusel */}
      <HeroScene products={carouselProducts.length > 0 ? carouselProducts : featuredFallback.slice(0, 9)} />

      {/* GÜVEN ŞERİDİ */}
      <section aria-label="Neden biz" className="border-b border-line bg-surface/40">
        <RevealGroup className="container-x grid grid-cols-2 gap-6 py-10 lg:grid-cols-3" stagger={0.1}>
          {TRUST.map((t, i) => (
            <div
              key={t.title}
              className={`flex items-start gap-3 ${
                i === 2 ? "col-span-2 justify-center lg:col-span-1" : ""
              }`}
            >
              <span
                className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-success/15 text-success"
                aria-hidden="true"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="h-3.5 w-3.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m5 13 4 4L19 7" />
                </svg>
              </span>
              <div>
                <p className="text-sm font-bold tracking-[-0.01em] text-ink sm:text-base">{t.title}</p>
                <p className="mt-0.5 text-xs leading-snug text-muted">{t.note}</p>
              </div>
            </div>
          ))}
        </RevealGroup>
      </section>

      {/* KATEGORİLER */}
      <section id="kategoriler" className="scene container-x scroll-mt-20 py-16 sm:py-20">
        <Parallax depth={1} className="pointer-events-none absolute -right-24 top-0 hidden h-72 w-72 lg:block" aria-hidden="true">
          <div className="glow h-full w-full" />
        </Parallax>

        <div className="relative">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-wider text-brand">Vitrin</p>
          </Reveal>
          <SceneHeading
            as="h2"
            text="Kategoriler"
            effect="mask"
            className="section-title mt-2"
          />
          <div className="mt-8">
            <CategoryCards />
          </div>
        </div>
      </section>

      {/* ÖNE ÇIKAN ÜRÜNLER — Apple-style sticky hikâye */}
      {storyProducts.length >= 2 && <ProductStory products={storyProducts} />}

      {featuredFallback.length > 0 && (
        <section className="container-x pb-16 pt-16 sm:pb-20 sm:pt-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Reveal>
                <p className="text-sm font-semibold uppercase tracking-wider text-brand">Vitrinden</p>
              </Reveal>
              <SceneHeading
                as="h2"
                text="Öne çıkan ürünler"
                effect="light"
                className="section-title mt-2"
              />
            </div>
            <Reveal delay={0.15}>
              <Link
                href="/telefonlar"
                className="text-sm font-semibold text-muted transition-colors hover:text-ink"
              >
                Tümünü gör →
              </Link>
            </Reveal>
          </div>
          <RevealGroup
            className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:gap-6"
            effect="wipe"
            stagger={0.08}
          >
            {featuredFallback.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </RevealGroup>
        </section>
      )}

      {/* HİZMET ŞERİDİ */}
      <section className="border-y border-line bg-surface/40">
        <div className="container-x py-16 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Reveal>
                <p className="text-sm font-semibold uppercase tracking-wider text-brand">Teknik servis</p>
              </Reveal>
              <SceneHeading
                as="h2"
                text="Hızlı ve garantili"
                effect="mask"
                className="section-title mt-2"
              />
            </div>
            <Reveal delay={0.15}>
              <Link href="/aksesuar-tamir" className="btn-ghost">
                Aksesuar &amp; Tamir →
              </Link>
            </Reveal>
          </div>

          <RevealGroup className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3" effect="wipe" stagger={0.08}>
            {SERVICES.map((s) => (
              <Link key={s.title} href="/aksesuar-tamir" className="card card-hover group p-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-base font-bold tracking-[-0.01em] text-ink">{s.title}</h3>
                  <span className="text-muted transition-colors group-hover:text-brand" aria-hidden="true">
                    →
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.note}</p>
              </Link>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* KONUM / İLETİŞİM */}
      <section id="konum" className="scene container-x scroll-mt-20 py-16 sm:py-20">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <Reveal>
              <p className="text-sm font-semibold uppercase tracking-wider text-brand">Mağaza</p>
            </Reveal>
            <SceneHeading
              as="h2"
              text="Bizi ziyaret edin"
              effect="mask"
              className="section-title mt-2"
            />

            <Reveal className="card mt-6 p-6" effect="up">
              <h3 className="text-base font-bold text-ink">Adres</h3>
              <address className="mt-2 text-sm not-italic leading-relaxed text-muted">
                {BUSINESS.address}
              </address>
              <p className="mt-3 rounded-xl bg-surface2 px-3 py-2 text-xs text-muted">
                <span className="font-semibold text-ink">Tarif:</span> {BUSINESS.directions}
              </p>

              <h3 className="mt-6 text-base font-bold text-ink">Çalışma saatleri</h3>
              <RevealGroup className="mt-2" effect="up" stagger={0.05} start="top 92%">
                <HoursTable />
              </RevealGroup>

              <div className="mt-6 flex flex-wrap gap-3">
                <DirectionsButton />
                <WhatsAppCta variant="ghost" label="WhatsApp'tan Yaz" />
              </div>
            </Reveal>
          </div>

          <Reveal className="card min-h-[320px] overflow-hidden p-2 lg:min-h-[440px]" effect="wipe">
            <MapEmbed />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
