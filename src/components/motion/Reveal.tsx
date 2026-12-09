"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import { createMotionContext, gsap } from "@/lib/motion/gsap";

type Effect = "up" | "wipe" | "scale";

type Props = {
  children: ReactNode;
  effect?: Effect;
  delay?: number;
  duration?: number;
  className?: string;
  as?: ElementType;
};

const FROM: Record<Effect, gsap.TweenVars> = {
  up: { y: 44, autoAlpha: 0 },
  wipe: { clipPath: "inset(0 0 100% 0)" },
  scale: { scale: 0.93, autoAlpha: 0 },
};

const TO: Record<Effect, gsap.TweenVars> = {
  up: { y: 0, autoAlpha: 1 },
  wipe: { clipPath: "inset(0 0 0% 0)" },
  scale: { scale: 1, autoAlpha: 1 },
};

/** Tek öğe girişi: yukarı yükselme, clip-path wipe veya ölçek belirmesi. */
export default function Reveal({
  children,
  effect = "up",
  delay = 0,
  duration = 0.8,
  className = "",
  as: Tag = "div",
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return createMotionContext(() => {
      const ctx = gsap.context(() => {
        gsap.fromTo(el, FROM[effect], {
          ...TO[effect],
          duration,
          delay,
          ease: effect === "wipe" ? "power4.inOut" : "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      }, el);
      return () => ctx.revert();
    });
  }, [effect, delay, duration]);

  return (
    <Tag ref={ref as never} className={className}>
      {children}
    </Tag>
  );
}
