"use client";

import { useEffect, useRef } from "react";
import { createMotionContext, gsap, ScrollTrigger } from "@/lib/motion/gsap";

type Effect = "light" | "mask" | "converge" | "rise";

type Props = {
  text: string;
  as?: "h1" | "h2" | "h3";
  effect?: Effect;
  className?: string;
  /** true: scroll beklemeden hemen oynat (hero gibi) */
  immediate?: boolean;
  id?: string;
};

/**
 * Başlık animasyonları (epic-design text-animations):
 * - light:    scroll ile kelime kelime aydınlanma (Apple prose)
 * - mask:     perde (curtain) yukarı kayarak giriş
 * - converge: sağdan/soldan kelime buluşması
 * - rise:     kısa yükselme + belirme
 */
export default function SceneHeading({
  text,
  as: Tag = "h2",
  effect = "mask",
  className = "",
  immediate = false,
  id,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const words = text.trim().split(/\s+/);
  const mid = Math.ceil(words.length / 2);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    return createMotionContext(() => {
      const inner = el.querySelector("[data-inner]") as HTMLElement | null;
      if (!inner) return;

      if (effect === "light") {
        const wordEls = Array.from(el.querySelectorAll<HTMLElement>(".word"));
        el.classList.add("lit-ready");
        const st = gsap.context(() => {
          ScrollTrigger.create({
            trigger: el,
            start: "top 85%",
            end: "top 35%",
            scrub: 0.4,
            onUpdate: (self) => {
              const lit = Math.ceil(self.progress * wordEls.length);
              wordEls.forEach((w, i) => w.classList.toggle("lit", i < lit));
            },
          });
        }, el);
        return () => {
          st.revert();
          el.classList.remove("lit-ready");
        };
      }

      const common = immediate
        ? {}
        : { scrollTrigger: { trigger: el, start: "top 85%", once: true } as const };

      const ctx = gsap.context(() => {
        if (effect === "mask") {
          gsap.from(inner, {
            yPercent: 110,
            duration: 0.9,
            ease: "power4.out",
            ...(immediate ? {} : common),
          });
        } else if (effect === "rise") {
          gsap.from(inner, {
            y: 40,
            autoAlpha: 0,
            duration: 0.75,
            ease: "power3.out",
            ...(immediate ? {} : common),
          });
        } else if (effect === "converge") {
          const wordEls = Array.from(el.querySelectorAll<HTMLElement>(".word"));
          const left = wordEls.slice(0, mid);
          const right = wordEls.slice(mid);
          gsap.from(left, {
            x: -90,
            autoAlpha: 0,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.05,
            ...(immediate ? {} : common),
          });
          gsap.from(right, {
            x: 90,
            autoAlpha: 0,
            duration: 0.9,
            ease: "power3.out",
            stagger: -0.05,
            ...(immediate ? {} : common),
          });
        }
      }, el);

      return () => ctx.revert();
    });
  }, [effect, immediate, mid]);

  const animateWords = effect === "light" || effect === "converge";

  return (
    <Tag
      id={id}
      ref={ref as never}
      aria-label={text}
      className={`${effect === "mask" ? "curtain" : ""} ${className}`}
    >
      <span data-inner className="block" aria-hidden={animateWords ? "true" : undefined}>
        {animateWords ? (
          words.map((w, i) => (
            <span key={`${w}-${i}`} className="word mr-[0.25em]">
              {w}
            </span>
          ))
        ) : (
          text
        )}
      </span>
      {animateWords && <span className="sr-only">{text}</span>}
    </Tag>
  );
}
