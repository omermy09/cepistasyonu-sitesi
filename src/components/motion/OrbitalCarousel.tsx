"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef } from "react";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/types";

type Props = { products: Product[] };

const BASE_SPEED = (Math.PI * 2) / 75; // tam tur ~75 sn — rahat okunabilir hız
const DRAG_SENSITIVITY = 0.006; // radyan / piksel
const CLICK_THRESHOLD = 8; // px — sürükleme/tık ayrımı

const frontness = (deg: number) => {
  const rel = (((deg % 360) + 540) % 360) - 180; // [-180, 180]
  return (Math.cos((rel * Math.PI) / 180) + 1) / 2; // 1 = önde, 0 = arkada
};

/**
 * 3D Orbital / Circular Carousel — yatay bir çember üzerinde dönen vitrin galerisi.
 * GPU: yalnızca transform / opacity / filter. Hover'da durur, kart öne çıkar,
 * bırakınca kaldığı yerden devam eder. Sürükleme + dokunmatik swipe destekli.
 */
export default function OrbitalCarousel({ products }: Props) {
  const items = products.slice(0, 9);
  const n = items.length;

  const wrapRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLAnchorElement | null>>([]);

  const angleRef = useRef(0); // radyan
  const speedRef = useRef(0);
  const targetRef = useRef(BASE_SPEED);
  const baseSpeedRef = useRef(BASE_SPEED);
  const draggingRef = useRef(false);
  const lastXRef = useRef(0);
  const movedRef = useRef(0);
  const radiusRef = useRef(320);
  const rafRef = useRef(0);
  const hoverRef = useRef(false);
  const hoverIdxRef = useRef(-1);
  const liftRef = useRef<number[]>([]);

  // --- Ölçek: yarıçap ve kart boyutu ekrana göre dinamik ---
  const layout = useCallback(() => {
    const wrap = wrapRef.current;
    if (!wrap || n === 0) return;
    const vw = wrap.clientWidth;
    // Kart kenarı ≈ sarmalayıcı genişliği / 2.45 (9 halkada perspektif dahil
    // kenarlardaki kartlar neredeyse duvara dayanır — taşma overflow ile kesilir)
    const cardW = Math.max(120, Math.min(264, (vw - 6) / 2.45));
    const radius = (cardW / 2) / Math.tan(Math.PI / n);
    radiusRef.current = radius;
    wrap.style.setProperty("--orb-w", `${cardW}px`);
    wrap.style.setProperty("--orb-r", `${radius}px`);
    wrap.style.setProperty("--orb-h", `${cardW + 36}px`);
    if (ringRef.current) {
      // Halkayı geriye taşı: ön kart z=0 yakınında kalsın (abartılı büyüme olmasın)
      ringRef.current.style.transform = `translateZ(${-radius * 0.6}px)`;
    }
  }, [n]);

  // --- rAF döngüsü ---
  useEffect(() => {
    if (n === 0) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      baseSpeedRef.current = 0;
      targetRef.current = 0;
    }

    layout();

    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      // yumuşak hız geçişi (hover'da 0'a, ayrılınca temel hıza)
      const target = draggingRef.current ? 0 : targetRef.current;
      speedRef.current += (target - speedRef.current) * (1 - Math.exp(-dt * 4));
      if (Math.abs(speedRef.current) < 1e-5 && target === 0) speedRef.current = 0;
      angleRef.current += speedRef.current * dt;

      const radius = radiusRef.current;
      const step = 360 / n;
      const angleDeg = (angleRef.current * 180) / Math.PI;

      for (let i = 0; i < n; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const a = angleDeg + i * step;
        const front = frontness(a);

        // hover'da kart yumuşakça öne kayar (eased lift)
        const prevLift = liftRef.current[i] ?? 0;
        const targetLift = i === hoverIdxRef.current ? 38 : 0;
        const lift = prevLift + (targetLift - prevLift) * (1 - Math.exp(-dt * 7));
        liftRef.current[i] = lift;

        el.style.transform = `rotateY(${a}deg) translateZ(${radius + lift}px)`;
        el.style.opacity = String(0.42 + front * 0.58);
        el.style.filter = `brightness(${(0.55 + front * 0.45).toFixed(3)}) blur(${(
          (1 - front) *
          2
        ).toFixed(2)}px)`;
        el.style.zIndex = String(Math.round(front * 100) + (lift > 1 ? 200 : 0));
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    const onResize = () => layout();
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", onResize);
    };
  }, [n, layout]);

  // --- Sürükleme / swipe ---
  const onPointerDown = (e: React.PointerEvent) => {
    draggingRef.current = true;
    movedRef.current = 0;
    lastXRef.current = e.clientX;
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    movedRef.current += Math.abs(dx);
    angleRef.current += dx * DRAG_SENSITIVITY;
  };

  const endDrag = () => {
    draggingRef.current = false;
  };

  // Sürükleme sonrası tıklamayı iptal et
  const onClickCapture = (e: React.MouseEvent) => {
    if (movedRef.current > CLICK_THRESHOLD) {
      e.preventDefault();
      e.stopPropagation();
      movedRef.current = 0;
    }
  };

  if (n === 0) return null;

  return (
    <div
      ref={wrapRef}
      className="orb-wrap relative mx-auto w-full select-none"
      style={{ perspective: "1400px", touchAction: "pan-y" }}
      onMouseEnter={() => {
        hoverRef.current = true;
        targetRef.current = 0;
      }}
      onMouseLeave={() => {
        hoverRef.current = false;
        if (baseSpeedRef.current > 0) targetRef.current = baseSpeedRef.current;
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onClickCapture={onClickCapture}
      aria-label={`Öne çıkan ${n} ürün, dönen galeri`}
    >
      <div
        ref={ringRef}
        className="relative mx-auto h-full w-full"
        style={{ transformStyle: "preserve-3d" }}
      >
        {items.map((p, i) => {
          const staticAngle = i * (360 / n);
          const front = frontness(staticAngle);
          return (
            <Link
              key={p.id}
              href={`/urun/${p.slug}`}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              onMouseEnter={() => {
                hoverIdxRef.current = i;
              }}
              onMouseLeave={() => {
                if (hoverIdxRef.current === i) hoverIdxRef.current = -1;
              }}
              aria-label={`${p.name} — ${formatPrice(p.price)} detayları`}
              className="orb-card group absolute left-1/2 top-1/2 block overflow-hidden rounded-2xl border border-line bg-surface shadow-card"
              style={{
                width: "var(--orb-w, 220px)",
                height: "var(--orb-w, 220px)",
                marginLeft: "calc(var(--orb-w, 220px) / -2)",
                marginTop: "calc(var(--orb-w, 220px) / -2)",
                transform: `rotateY(${staticAngle}deg) translateZ(var(--orb-r, 320px))`,
                opacity: 0.42 + front * 0.58,
                filter: `brightness(${0.55 + front * 0.45}) blur(${((1 - front) * 2).toFixed(2)}px)`,
                zIndex: Math.round(front * 100),
                willChange: "transform, opacity",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.images[0]}
                alt={`${p.name} kapak fotoğrafı`}
                loading="lazy"
                draggable={false}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.05]"
              />

              {/* Alt katman: gradient + cam bilgi alanı (kompakt — fotoğraf baskın) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-black/90 via-black/40 to-transparent"
              />
              <div className="absolute inset-x-1.5 bottom-1.5 rounded-lg border border-white/10 bg-black/50 px-2.5 py-1 backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-0.5">
                <p className="truncate text-[11px] font-semibold leading-tight text-ink sm:text-xs">
                  {p.name}
                </p>
                <p className="mt-0.5 text-xs font-extrabold leading-tight tracking-[-0.01em] text-brand-hover sm:text-sm">
                  {formatPrice(p.price)}
                </p>
              </div>

              {/* Hover vurgusu: kart hafifçe öne çıkar */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 ring-2 ring-brand/70 transition-opacity duration-300 group-hover:opacity-100"
              />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
