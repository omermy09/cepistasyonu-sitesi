"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/** epic-design depth factors — parallax hız çarpanları */
export const DEPTH_FACTORS: Record<number, number> = {
  0: 0.1,
  1: 0.25,
  2: 0.5,
  3: 0.8,
  4: 1.0,
  5: 1.2,
};

/**
 * Hareketli animasyonları yalnızca kullanıcı izin veriyorsa kurar.
 * prefers-reduced-motion: no-preference şartı matchMedia içinde zorunlu.
 * Dönen fonksiyon cleanup için gsap.context / matchMedia.revert çağırır.
 */
export function createMotionContext(
  setup: (mm: ReturnType<typeof gsap.matchMedia>) => void,
) {
  if (typeof window === "undefined") return () => {};
  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => setup(mm));
  return () => mm.revert();
}

/** Masaüstü + izinli hareket (pin/scrub gerektiren efektler için). */
export function createDesktopMotionContext(
  setup: (mm: ReturnType<typeof gsap.matchMedia>) => void,
) {
  if (typeof window === "undefined") return () => {};
  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference) and (min-width: 1024px)", () =>
    setup(mm),
  );
  return () => mm.revert();
}

export { gsap, ScrollTrigger };
