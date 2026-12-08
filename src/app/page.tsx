import Link from "next/link";
import { getProducts } from "@/lib/products";
import { BUSINESS } from "@/lib/business";
import ProductCard from "@/components/ProductCard";
import WhatsAppCta from "@/components/WhatsAppCta";
import { DirectionsButton, HoursTable, MapEmbed } from "@/components/MapEmbed";
import CategoryCards from "@/components/CategoryCards";

export const dynamic = "force-dynamic";

const TRUST = [
  { title: "Garantili işçilik", note: "Değişen parçada 1 yıl garanti" },
  { title: "Aynı gün servis", note: "Çoğu onarım aynı gün biter" },
  { title: "4,9/5 Google puanı", note: "593 yorumdan oluşan puan" },
  { title: "9+ yıl deneyim", note: "Sevgi Yolu'nda köklü mağaza" },
];

const SERVICES = [
  { title: "Ekran değişimi", note: "Kırık, çatlak ekranlarda orijinal kalite" },
  { title: "Batarya değişimi", note: "Deji batarya — 1 yıl garantili" },
  { title: "Şarj soketi", note: "Şarj olmuyor, gevşek bağlantı sorunları" },
  { title: "Hoparlör", note: "Ses gelmiyor, kısılma, cızırtı" },
  { title: "Veri aktarımı", note: "Telefonlar arası rehber, fotoğraf taşıma" },
  { title: "Kılıf & ekran koruyucu", note: "Cihazınıza uygun aksesuar seçimi" },
];

const HERO_TAGS = [
  { label: "Ekran Değişimi", pos: "left-0 top-2 sm:-left-4", delay: "0s" },
  { label: "Deji Batarya", pos: "right-0 top-6 sm:-right-2", delay: "0.8s" },
  { label: "1 Yıl Garantili", pos: "left-2 bottom-8 sm:-left-6", delay: "1.6s" },
  { label: "Aynı Gün Servis", pos: "right-2 bottom-4 sm:-right-6", delay: "2.4s" },
];

export default function HomePage() {
  const products = getProducts();
  const featured = products.filter((p) => p.featured).slice(0, 6);
  const featuredFallback = featured.length >= 4 ? featured : products.slice(0, 6);

  return (
    <main id="icerik">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-line">
        <div
          className="glow pointer-events-none absolute -top-40 right-0 h-[520px] w-[520px] sm:-top-20 sm:h-[640px] sm:w-[640px]"
          aria-hidden="true"
        />
        <div className="container-x relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:gap-8 lg:py-28">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white/5 px-4 py-2 text-xs font-medium text-muted sm:text-sm">
              <span className="text-brand" aria-hidden="true">★</span>
              Aydın / Efeler · Google&apos;da 4,9 ★ · 593 yorum
            </p>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-[-0.02em] sm:text-5xl lg:text-6xl">
              Telefonunuz için <span className="text-brand">doğru adres.</span>
            </h1>

            <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
              Sıfır ve ikinci el telefonlar, yenilenmiş cihazlar, aksesuar ve garantili
              teknik servis. Sevgi Yolu&apos;ndaki mağazamızda, güler yüzlü hizmetle.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#kategoriler" className="btn-brand">
                Ürünleri Gör
              </a>
              <WhatsAppCta variant="ghost" label="WhatsApp'tan Yaz" />
            </div>
          </div>

          {/* Dekoratif elmas + yüzen etiketler */}
          <div className="relative mx-auto w-full max-w-sm lg:max-w-md" aria-hidden="true">
            <div
              className="glow absolute inset-0 -m-10 rounded-full"
              style={{ background: "radial-gradient(circle, rgba(218,58,64,0.22) 0%, rgba(218,58,64,0) 68%)" }}
            />
            <div className="relative flex aspect-square items-center justify-center">
              <img
                src="/ikon.svg"
                alt=""
                width={260}
                height={260}
                className="h-40 w-40 drop-shadow-[0_0_50px_rgba(218,58,64,0.45)] sm:h-56 sm:w-56 lg:h-64 lg:w-64"
              />
              {HERO_TAGS.map((t) => (
                <span
                  key={t.label}
                  className={`absolute ${t.pos} animate-float rounded-full border border-line bg-surface/90 px-3 py-1.5 text-[11px] font-semibold text-ink shadow-card backdrop-blur sm:text-xs`}
                  style={{ animationDelay: t.delay }}
                >
                  {t.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* GÜVEN ŞERİDİ */}
      <section aria-label="Neden biz" className="border-b border-line bg-surface/40">
        <div className="container-x grid grid-cols-2 gap-6 py-10 lg:grid-cols-4">
          {TRUST.map((t) => (
            <div key={t.title} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-success/15 text-success" aria-hidden="true">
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
        </div>
      </section>

      {/* KATEGORİLER */}
      <section id="kategoriler" className="container-x scroll-mt-20 py-16 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-brand">Vitrin</p>
            <h2 className="section-title mt-2">Kategoriler</h2>
          </div>
        </div>
        <div className="mt-8">
          <CategoryCards />
        </div>
      </section>

      {/* ÖNE ÇIKAN ÜRÜNLER */}
      {featuredFallback.length > 0 && (
        <section className="container-x pb-16 sm:pb-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-brand">Vitrinden</p>
              <h2 className="section-title mt-2">Öne çıkan ürünler</h2>
            </div>
            <Link href="/telefonlar" className="text-sm font-semibold text-muted transition-colors hover:text-ink">
              Tümünü gör →
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-6">
            {featuredFallback.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* HİZMET ŞERİDİ */}
      <section className="border-y border-line bg-surface/40">
        <div className="container-x py-16 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-brand">Teknik servis</p>
              <h2 className="section-title mt-2">Hızlı ve garantili</h2>
            </div>
            <Link href="/aksesuar-tamir" className="btn-ghost">
              Aksesuar &amp; Tamir →
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <Link
                key={s.title}
                href="/aksesuar-tamir"
                className="card card-hover group p-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-base font-bold tracking-[-0.01em] text-ink">{s.title}</h3>
                  <span
                    className="text-muted transition-colors group-hover:text-brand"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.note}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* KONUM / İLETİŞİM */}
      <section id="konum" className="container-x scroll-mt-20 py-16 sm:py-20">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-brand">Mağaza</p>
            <h2 className="section-title mt-2">Bizi ziyaret edin</h2>

            <div className="card mt-6 p-6">
              <h3 className="text-base font-bold text-ink">Adres</h3>
              <address className="mt-2 text-sm not-italic leading-relaxed text-muted">
                {BUSINESS.address}
              </address>
              <p className="mt-3 rounded-xl bg-surface2 px-3 py-2 text-xs text-muted">
                <span className="font-semibold text-ink">Tarif:</span> {BUSINESS.directions}
              </p>

              <h3 className="mt-6 text-base font-bold text-ink">Çalışma saatleri</h3>
              <div className="mt-2">
                <HoursTable />
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <DirectionsButton />
                <WhatsAppCta variant="ghost" label="WhatsApp'tan Yaz" />
              </div>
            </div>
          </div>

          <div className="card min-h-[320px] overflow-hidden p-2 lg:min-h-[440px]">
            <MapEmbed />
          </div>
        </div>
      </section>
    </main>
  );
}
