"use client";

import { useEffect, useRef } from "react";
import SceneHeading from "./SceneHeading";
import WhatsAppCta from "../WhatsAppCta";
import { createDesktopMotionContext, createMotionContext, gsap } from "@/lib/motion/gsap";

const TAGS = [
  { label: "Ekran Değişimi", pos: "left-0 top-2 sm:-left-4", delay: "0s", sx: -130, sy: -70 },
  { label: "Deji Batarya", pos: "right-0 top-6 sm:-right-2", delay: "0.8s", sx: 130, sy: -60 },
  { label: "1 Yıl Garantili", pos: "left-2 bottom-8 sm:-left-6", delay: "1.6s", sx: -130, sy: 80 },
  { label: "Aynı Gün Servis", pos: "right-2 bottom-4 sm:-right-6", delay: "2.4s", sx: 130, sy: 70 },
];

/**
 * Ana sayfa hero sahnesi (epic-design):
 * depth-0 zemin parıltısı · depth-1 atmosfer · depth-2 yüzen etiketler
 * depth-3 elmas hero · depth-4 metin/UI
 * Giriş: converge + elastic drop · Masaüstü: pin + scrub çıkış/serpilme
 */
export default function HeroScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const ikonRef = useRef<HTMLImageElement>(null);
  const tagsRef = useRef<HTMLDivElement>(null);

  // Giriş animasyonları (mobil dahil, izin varsa)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    return createMotionContext(() => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from("[data-hero-badge]", { y: 24, autoAlpha: 0, duration: 0.7 }, 0.1)
          .from("[data-hero-sub]", { y: 30, autoAlpha: 0, duration: 0.8 }, 0.3)
          .from("[data-hero-cta] > *", { y: 24, autoAlpha: 0, duration: 0.6, stagger: 0.08 }, 0.45)
          .from(
            ikonRef.current,
            { scale: 0.5, y: -90, autoAlpha: 0, duration: 1.15, ease: "elastic.out(1, 0.55)" },
            0.25,
          )
          .from(
            "[data-hero-tag]",
            { scale: 0, autoAlpha: 0, duration: 0.6, ease: "back.out(2)", stagger: 0.1 },
            0.75,
          );
      }, section);
      return () => ctx.revert();
    });
  }, []);

  // Masaüstü: pin + scrub — metin çıkış, elmas büyüme, etiketler serpilme
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    return createDesktopMotionContext(() => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=85%",
            pin: true,
            scrub: 1,
            anticipatePin: 1,
          },
        });

        tl.to(textRef.current, { y: -70, autoAlpha: 0, ease: "none" }, 0)
          .to(ikonRef.current, { scale: 1.3, rotation: 6, ease: "none" }, 0)
          .to(glowRef.current, { scale: 1.3, y: -60, ease: "none" }, 0);

        TAGS.forEach((t, i) => {
          tl.to(
            `[data-hero-tag="${i}"]`,
            { x: t.sx, y: t.sy, autoAlpha: 0.1, ease: "none" },
            0,
          );
        });
      }, section);
      return () => ctx.revert();
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      className="scene overflow-hidden border-b border-line"
      data-scene="hero"
      aria-labelledby="hero-title"
    >
      {/* depth-0 — uzak zemin parıltısı */}
      <div className="layer depth-0" data-depth="0" aria-hidden="true">
        <div
          ref={glowRef}
          className="glow absolute -top-40 right-0 h-[520px] w-[520px] sm:-top-20 sm:h-[640px] sm:w-[640px]"
        />
      </div>

      {/* depth-1 — atmosfer */}
      <div className="layer depth-1" data-depth="1" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 45% at 75% 40%, rgba(218,58,64,0.12) 0%, rgba(218,58,64,0) 70%)",
          }}
        />
      </div>

      {/* depth-4 — metin/UI */}
      <div
        data-depth="4"
        className="container-x relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:gap-8 lg:py-28"
      >
        <div ref={textRef} className="max-w-xl">
          <p
            data-hero-badge
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white/5 px-4 py-2 text-xs font-medium text-muted sm:text-sm"
          >
            <span className="text-brand" aria-hidden="true">★</span>
            Aydın / Efeler · Google&apos;da 4,9 ★ · 593 yorum
          </p>

          <SceneHeading
            id="hero-title"
            as="h1"
            text="Telefonunuz için doğru adres."
            effect="converge"
            immediate
            className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-5xl lg:text-6xl"
          />

          <p
            data-hero-sub
            className="mt-5 text-base leading-relaxed text-muted sm:text-lg"
          >
            Sıfır ve ikinci el telefonlar, yenilenmiş cihazlar, aksesuar ve garantili
            teknik servis. Sevgi Yolu&apos;ndaki mağazamızda, güler yüzlü hizmetle.
          </p>

          <div data-hero-cta className="mt-8 flex flex-wrap gap-3">
            <a href="#kategoriler" className="btn-brand">
              Ürünleri Gör
            </a>
            <WhatsAppCta variant="ghost" label="WhatsApp'tan Yaz" />
          </div>
        </div>

        {/* depth-3 — dekoratif elmas + depth-2 yüzen etiketler */}
        <div
          ref={visualRef}
          data-depth="3"
          className="relative mx-auto w-full max-w-sm lg:max-w-md"
          aria-hidden="true"
        >
          <div
            className="glow absolute inset-0 -m-10 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(218,58,64,0.22) 0%, rgba(218,58,64,0) 68%)",
            }}
          />
          <div className="relative flex aspect-square items-center justify-center">
            <img
              ref={ikonRef}
              src="/logo-mark.png"
              alt=""
              width={260}
              height={260}
              className="h-40 w-40 drop-shadow-[0_0_50px_rgba(218,58,64,0.45)] sm:h-56 sm:w-56 lg:h-64 lg:w-64"
            />
            <div ref={tagsRef} className="contents">
              {TAGS.map((t, i) => (
                <span
                  key={t.label}
                  data-hero-tag={i}
                  data-depth="2"
                  className={`absolute ${t.pos} rounded-full border border-line bg-surface/90 shadow-card backdrop-blur`}
                >
                  <span
                    className="block animate-float px-3 py-1.5 text-[11px] font-semibold text-ink sm:text-xs"
                    style={{ animationDelay: t.delay }}
                  >
                    {t.label}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
