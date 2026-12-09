import Link from "next/link";
import Logo from "./Logo";
import { BUSINESS } from "@/lib/business";

const NAV = [
  { href: "/telefonlar", label: "Telefonlar" },
  { href: "/bilgisayarlar", label: "Bilgisayarlar" },
  { href: "/saatler", label: "Saatler" },
  { href: "/aksesuarlar", label: "Aksesuarlar" },
  { href: "/aksesuar-tamir", label: "Aksesuar & Tamir" },
  { href: "/iletisim", label: "İletişim" },
];

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-line bg-surface/60">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            Sıfır ve ikinci el telefonlar, yenilenmiş cihazlar, aksesuar ve garantili
            teknik servis. Aydın / Efeler&apos;de, Sevgi Yolu&apos;nda.
          </p>
          <p className="mt-4 text-sm font-medium text-ink">{BUSINESS.ratingLabel}</p>
        </div>

        <nav aria-label="Alt bilgi menüsü">
          <h2 className="text-sm font-bold uppercase tracking-wider text-muted">Sayfalar</h2>
          <ul className="mt-4 space-y-2.5">
            {NAV.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-sm text-muted transition-colors hover:text-ink"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-muted">Sosyal</h2>
          <ul className="mt-4 space-y-2.5">
            {BUSINESS.socials.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted transition-colors hover:text-ink"
                >
                  {s.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-muted">Adres</h2>
          <address className="mt-4 text-sm not-italic leading-relaxed text-muted">
            {BUSINESS.address}
          </address>
          <p className="mt-2 text-xs text-muted/80">Tarif: {BUSINESS.directions}</p>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-muted sm:flex-row">
          <p>© 2026 Cep İstasyonu</p>
          <p>{BUSINESS.area}</p>
        </div>
      </div>
    </footer>
  );
}
