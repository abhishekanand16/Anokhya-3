"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

/** A short fan of foil, composed once so the pop is the same every load. */
const bits = [
  { x: -108, y: -18, rot: -42, w: 1.5, h: 9, color: "#c9863a" },
  { x: -86, y: -40, rot: -24, w: 2, h: 12, color: "#f6d37a" },
  { x: -64, y: -22, rot: 36, w: 2, h: 6, color: "#f5f1ea" },
  { x: -46, y: -54, rot: -14, w: 1.5, h: 10, color: "#e8b15a" },
  { x: -22, y: -34, rot: 18, w: 2, h: 8, color: "#f6d37a" },
  { x: -6, y: -62, rot: -6, w: 1.5, h: 7, color: "#f5f1ea" },
  { x: 12, y: -28, rot: 48, w: 2, h: 6, color: "#e8740f" },
  { x: 30, y: -50, rot: -20, w: 1.5, h: 11, color: "#f6d37a" },
  { x: 52, y: -24, rot: 16, w: 2, h: 8, color: "#e8b15a" },
  { x: 74, y: -46, rot: 28, w: 1.5, h: 10, color: "#f5f1ea" },
  { x: 98, y: -16, rot: 40, w: 1.5, h: 9, color: "#c9863a" },
  { x: -78, y: -8, rot: 62, w: 2, h: 5, color: "#f6d37a" },
  { x: 62, y: -8, rot: -58, w: 2, h: 5, color: "#f6d37a" },
] as const;

export function WrapBurst() {
  const root = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const motion = gsap.matchMedia();

      motion.add("(prefers-reduced-motion: no-preference)", () => {
        const pieces = gsap.utils.toArray<HTMLElement>("[data-burst='bit']");
        const tl = gsap.timeline({ delay: 0.92 });

        tl.fromTo(
          pieces,
          { autoAlpha: 0, y: 8, scaleY: 0.35 },
          {
            autoAlpha: 1,
            scaleY: 1,
            x: (index) => bits[index]?.x ?? 0,
            y: (index) => bits[index]?.y ?? 0,
            rotation: (index) => bits[index]?.rot ?? 0,
            duration: 0.62,
            ease: "power3.out",
            stagger: { amount: 0.1, from: "center" },
          },
        ).to(
          pieces,
          {
            autoAlpha: 0,
            y: "+=16",
            duration: 0.48,
            ease: "power2.in",
            stagger: { amount: 0.12, from: "edges" },
          },
          "-=0.06",
        );
      });

      return () => motion.revert();
    },
    { scope: root },
  );

  return (
    <span ref={root} className="pointer-events-none absolute inset-0" aria-hidden>
      {bits.map((bit) => (
        <span
          key={`${bit.x}-${bit.y}`}
          data-burst="bit"
          className="absolute top-1/2 left-1/2 block origin-center opacity-0"
          style={{
            width: bit.w,
            height: bit.h,
            marginLeft: -bit.w / 2,
            marginTop: -bit.h / 2,
            backgroundColor: bit.color,
          }}
        />
      ))}
    </span>
  );
}
