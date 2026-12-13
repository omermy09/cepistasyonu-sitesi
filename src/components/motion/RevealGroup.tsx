"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { createMotionContext, gsap } from "@/lib/motion/gsap";

type Effect = "up" | "wipe" | "scale";

type Props = {
  children: ReactNode;
  effect?: Effect;
  stagger?: number;
  className?: string;
  /** karta özel ek delay (sıra ile büyür) */
  start?: string;
};

const FROM: Record<Effect, gsap.TweenVars> = {
  up: { y: 48, autoAlpha: 0 },
  wipe: { clipPath: "inset(0 0 100% 0)" },
  scale: { scale: 0.92, autoAlpha: 0 },
};

const TO: Record<Effect, gsap.TweenVars> = {
  up: { y: 0, autoAlpha: 1 },
  wipe: { clipPath: "inset(0 0 0% 0)" },
  scale: { scale: 1, autoAlpha: 1 },
};

/** Çocuk öğeleri sıralı (stagger) giriş animasyonu. */
export default function RevealGroup({
  children,
  effect = "up",
  stagger = 0.08,
  className = "",
  start = "top 85%",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const kids = Array.from(el.children);
    if (kids.length === 0) return;

    return createMotionContext(() => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          kids,
          FROM[effect],
          {
            ...TO[effect],
            duration: 0.85,
            ease: effect === "wipe" ? "power4.inOut" : "power3.out",
            stagger,
            scrollTrigger: { trigger: el, start, once: true },
          },
        );
      }, el);
      return () => ctx.revert();
    });
  }, [effect, stagger, start]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
