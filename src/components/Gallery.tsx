"use client";

import { useCallback, useEffect, useState } from "react";

type Props = {
  images: string[];
  name: string;
};

/** Fotoğraf galerisi + tam ekran lightbox (ok tuşları, kaydırma, Esc). */
export default function Gallery({ images, name }: Props) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const total = images.length;

  const prev = useCallback(
    () => setIndex((i) => (total > 0 ? (i - 1 + total) % total : 0)),
    [total],
  );
  const next = useCallback(() => setIndex((i) => (total > 0 ? (i + 1) % total : 0)), [total]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, prev, next]);

  // Kaydırma (swipe) desteği
  const [touchX, setTouchX] = useState<number | null>(null);
  const onTouchStart = (e: React.TouchEvent) => setTouchX(e.touches[0].clientX);
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 45) (dx > 0 ? prev : next)();
    setTouchX(null);
  };

  if (total === 0) {
    return (
      <div
        className="flex aspect-square items-center justify-center rounded-2xl border border-line bg-surface2 text-muted"
        role="img"
        aria-label={`${name} için görsel yok`}
      >
        Görsel yok
      </div>
    );
  }

  const current = images[index];

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group relative block aspect-square w-full overflow-hidden rounded-2xl border border-line bg-surface2"
        aria-label={`${name} görselini tam ekran aç`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={current}
          alt={`${name} — görsel ${index + 1}/${total}`}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <span className="absolute bottom-3 right-3 rounded-full bg-black/60 px-3 py-1.5 text-xs font-medium text-white backdrop-blur">
          🔍 Büyüt
        </span>
        {total > 1 && (
          <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
            {index + 1} / {total}
          </span>
        )}
      </button>

      {total > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Ürün görselleri">
          {images.map((img, i) => (
            <button
              key={img + i}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Görsel ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 transition-colors ${
                i === index ? "border-brand" : "border-line opacity-70 hover:opacity-100"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img} alt="" className="h-full w-full object-cover" loading="lazy" />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${name} görselleri`}
          className="fixed inset-0 z-[100] flex flex-col bg-black/95"
          onClick={() => setOpen(false)}
        >
          <div className="flex items-center justify-between px-4 py-3">
            <p className="text-sm font-medium text-white/80">
              {index + 1} / {total}
            </p>
            <button
              type="button"
              autoFocus
              onClick={() => setOpen(false)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10"
              aria-label="Kapat (Esc)"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <div
            className="relative flex flex-1 items-center justify-center px-4 pb-6"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            {total > 1 && (
              <button
                type="button"
                onClick={prev}
                aria-label="Önceki görsel"
                className="absolute left-2 z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white transition-colors hover:bg-white/10 sm:left-6"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 5l-7 7 7 7" />
                </svg>
              </button>
            )}

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={current}
              alt={`${name} — tam ekran görsel ${index + 1}/${total}`}
              className="max-h-full max-w-full rounded-lg object-contain"
              onClick={(e) => e.stopPropagation()}
            />

            {total > 1 && (
              <button
                type="button"
                onClick={next}
                aria-label="Sonraki görsel"
                className="absolute right-2 z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white transition-colors hover:bg-white/10 sm:right-6"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            )}
          </div>

          <p className="pb-[max(12px,env(safe-area-inset-bottom))] text-center text-xs text-white/50">
            ← → tuşlarıyla gezinin · Esc ile kapatın
          </p>
        </div>
      )}
    </div>
  );
}
