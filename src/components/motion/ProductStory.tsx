"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/types";
import ConditionBadge from "../ConditionBadge";
import { createMotionContext, gsap } from "@/lib/motion/gsap";

type Props = { products: Product[] };

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Apple-style ürün hikâyesi (epic-design Pattern 2 — pinned sticky):
 * Masaüstünde bölüm sabitlenir; görseller ve metinler scrub ile
 * birbirine geçer. Hareket izni yoksa/mobilde: kart ızgarasına düşer.
 */
export default function ProductStory({ products }: Props) {
  const [pinned, setPinned] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  // Masaüstü + hareket izni varsa pinned moda geç
  useIsoLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(
      "(prefers-reduced-motion: no-preference) and (min-width: 1024px) and (pointer: fine)",
      () => {
        setPinned(true);
        return () => setPinned(false);
      },
    );
    return () => mm.revert();
  }, []);

  // Pinned mod: scrub timeline
  useEffect(() => {
    if (!pinned) return;
    const section = sectionRef.current;
    if (!section) return;
    const n = products.length;
    if (n < 2) return;

    return createMotionContext(() => {
      const imgs = gsap.utils.toArray<HTMLElement>("[data-story-visual]");
      const texts = gsap.utils.toArray<HTMLElement>("[data-story-text]");
      if (imgs.length !== n || texts.length !== n) return;

      const ctx = gsap.context(() => {
        gsap.set(imgs.slice(1), { autoAlpha: 0, scale: 0.94 });
        gsap.set(texts.slice(1), { autoAlpha: 0, y: 40 });

        const dots = gsap.utils.toArray<HTMLElement>("[data-story-dot]");
        const setActiveDot = (index: number) => {
          dots.forEach((dot, i) => {
            dot.classList.toggle("bg-brand", i === index);
            dot.classList.toggle("bg-white/15", i !== index);
          });
        };
        const syncDot = (progress: number) => {
          setActiveDot(
            Math.min(n - 1, Math.max(0, Math.round(progress * (n - 1)))),
          );
        };
        syncDot(0);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: `+=${n * 85}%`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            onUpdate: (self) => syncDot(self.progress),
            onRefresh: (self) => syncDot(self.progress),
          },
        });

        for (let i = 1; i < n; i++) {
          const at = i;
          tl.to(imgs[i - 1], { autoAlpha: 0, scale: 1.08, duration: 0.5, ease: "none" }, at - 0.3)
            .to(imgs[i], { autoAlpha: 1, scale: 1, duration: 0.5, ease: "none" }, at - 0.3)
            .to(texts[i - 1], { autoAlpha: 0, y: -40, duration: 0.4, ease: "none" }, at - 0.25)
            .to(texts[i], { autoAlpha: 1, y: 0, duration: 0.4, ease: "none" }, at - 0.15);
        }
        tl.to({}, { duration: 0.6 }); // son üründe bekleme
      }, section);
      return () => ctx.revert();
    });
  }, [pinned, products]);

  if (products.length === 0) return null;

  // ---- Pinned görünüm (masaüstü, hareket izinli) ----
  if (pinned) {
    return (
      <section
        ref={sectionRef}
        className="scene overflow-hidden border-y border-line bg-surface/30"
        data-scene="story"
        aria-label="Öne çıkan ürünler hikâyesi"
      >
        <div className="container-x flex h-screen flex-col justify-center py-20">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            {/* Sol: görseller (depth-3) */}
            <div
              ref={visualRef}
              data-depth="3"
              className="relative mx-auto aspect-square w-full max-w-lg"
            >
              {products.map((p, i) => (
                <div
                  key={p.id}
                  data-story-visual
                  className="absolute inset-0 flex items-center justify-center"
                  style={{ visibility: i === 0 ? "visible" : "hidden" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.images[0]}
                    alt={`${p.name} — öne çıkan ürün`}
                    className="max-h-full max-w-full rounded-3xl object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.5)]"
                  />
                </div>
              ))}
            </div>

            {/* Sağ: metinler (depth-4) */}
            <div ref={textRef} data-depth="4" className="relative min-h-[340px]">
              {products.map((p, i) => (
                <div
                  key={p.id}
                  data-story-text
                  className="absolute inset-0 flex flex-col justify-center"
                  style={{ visibility: i === 0 ? "visible" : "hidden" }}
                >
                  <ConditionBadge condition={p.condition} />
                  <h3 className="mt-4 text-3xl font-extrabold leading-tight tracking-[-0.02em] xl:text-4xl">
                    {p.name}
                  </h3>
                  <p className="mt-3 text-2xl font-extrabold tracking-[-0.02em] text-brand">
                    {formatPrice(p.price)}
                  </p>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-base">
                    {p.description}
                  </p>
                  <Link
                    href={`/urun/${p.slug}`}
                    className="btn-brand mt-7 self-start"
                    aria-label={`${p.name} detaylarını gör`}
                  >
                    İncele →
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* İlerleme noktaları */}
          <div className="mt-10 flex justify-center gap-2" aria-hidden="true">
            {products.map((_, i) => (
              <span
                key={i}
                data-story-dot
                className={`h-1.5 w-8 rounded-full transition-colors duration-300 ${
                  i === 0 ? "bg-brand" : "bg-white/15"
                }`}
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ---- Yığın görünüm (mobil / hareket izni yok) ----
  return (
    <section
      ref={sectionRef}
      className="border-y border-line bg-surface/30 py-14 sm:py-16"
      aria-label="Öne çıkan ürünler hikâyesi"
    >
      <div className="container-x">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <Link
              key={p.id}
              href={`/urun/${p.slug}`}
              className="card card-hover group flex flex-col overflow-hidden"
            >
              <div className="relative aspect-square overflow-hidden bg-surface2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.images[0]}
                  alt={`${p.name} — öne çıkan ürün görseli`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
                <div className="absolute left-3 top-3">
                  <ConditionBadge condition={p.condition} />
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-base font-bold leading-snug tracking-[-0.01em]">
                  {p.name}
                </h3>
                <p className="mt-2 text-lg font-extrabold tracking-[-0.02em] text-brand">
                  {formatPrice(p.price)}
                </p>
                <span className="mt-4 text-xs font-semibold text-muted group-hover:text-ink">
                  Detay →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
