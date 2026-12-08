"use client";

import { useEffect, useRef, type HTMLAttributes } from "react";
import { createMotionContext, DEPTH_FACTORS, gsap } from "@/lib/motion/gsap";

type Props = HTMLAttributes<HTMLDivElement> & {
  depth: 0 | 1 | 2 | 3 | 4 | 5;
};

/** Scroll'a bağlı derinlik parallax'ı (epic-design Pattern 1). */
export default function Parallax({ depth, className = "", children, ...rest }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const scene = el.closest(".scene");
    return createMotionContext(() => {
      const ctx = gsap.context(() => {
        gsap.to(el, {
          yPercent: -14 * DEPTH_FACTORS[depth],
          ease: "none",
          scrollTrigger: {
            trigger: scene ?? el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }, el);
      return () => ctx.revert();
    });
  }, [depth]);

  return (
    <div ref={ref} data-depth={depth} className={className} {...rest}>
      {children}
    </div>
  );
}
