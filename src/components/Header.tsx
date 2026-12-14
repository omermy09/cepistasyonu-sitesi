"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import WhatsAppCta from "./WhatsAppCta";

const LINKS = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/telefonlar", label: "Telefonlar" },
  { href: "/bilgisayarlar", label: "Bilgisayarlar" },
  { href: "/saatler", label: "Saatler" },
  { href: "/aksesuarlar", label: "Aksesuarlar" },
  { href: "/aksesuar-tamir", label: "Aksesuar & Tamir" },
  { href: "/iletisim", label: "İletişim" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* NOT: backdrop-filter, fixed çocuklar için containing block oluşturur;
          bu yüzden tam ekran menü header'ın DIŞINDA render edilir. */}
      <header className="sticky top-0 z-50 border-b border-line bg-bg/85 backdrop-blur-md">
        <div className="container-x flex h-16 items-center justify-between gap-4">
          <Logo />

          {/* Masaüstü menü */}
          <nav aria-label="Ana menü" className="hidden shrink-0 xl:block">
            <ul className="flex items-center gap-0.5">
              {LINKS.map((l) => {
                const active = pathname === l.href;
                return (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      aria-current={active ? "page" : undefined}
                      className={`whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition-colors duration-150 ${
                        active
                          ? "bg-white/10 text-ink"
                          : "text-muted hover:bg-white/5 hover:text-ink"
                      }`}
                    >
                      {l.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <WhatsAppCta size="sm" className="hidden sm:inline-flex" />
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white/5 text-ink transition-colors hover:bg-white/10 xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
                  <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
                  <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobil tam ekran menü (header dışında, viewport'a sabit) */}
      {open && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menü"
          className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto border-t border-line bg-bg xl:hidden"
        >
          <nav aria-label="Mobil menü" className="container-x py-6">
            <ul className="flex flex-col gap-1">
              {LINKS.map((l) => {
                const active = pathname === l.href;
                return (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      aria-current={active ? "page" : undefined}
                      className={`block rounded-2xl px-4 py-4 text-lg font-semibold tracking-[-0.02em] transition-colors ${
                        active ? "bg-surface2 text-ink" : "text-muted hover:bg-surface hover:text-ink"
                      }`}
                    >
                      {l.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-6 border-t border-line pt-6">
              <WhatsAppCta className="w-full" label="WhatsApp'tan Yaz" />
              <p className="mt-3 text-center text-xs text-muted">
                Kazım Karabekir Cd. (Sevgi Yolu) No:6, Efeler / Aydın
              </p>
            </div>
            <button
              ref={closeBtnRef}
              type="button"
              className="sr-only"
              onClick={() => setOpen(false)}
            >
              Menüyü kapat
            </button>
          </nav>
        </div>
      )}
    </>
  );
}
