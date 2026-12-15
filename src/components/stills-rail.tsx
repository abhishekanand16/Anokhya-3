"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { recapPhotos } from "@/data/recap";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const frame = {
  feature: "h-64 w-[min(78vw,22rem)] border-[var(--color-gold)]/35 sm:h-80 sm:w-[26rem]",
  portrait: "h-52 w-[min(82vw,22rem)] border-[var(--color-border)] sm:h-64 sm:w-[26rem]",
  support: "h-52 w-56 border-[var(--color-border)] sm:h-64 sm:w-72",
} as const;

export function StillsRail() {
  const pin = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const motion = gsap.matchMedia();

      motion.add(
        {
          reduce: "(prefers-reduced-motion: reduce)",
          motion: "(prefers-reduced-motion: no-preference)",
        },
        (context) => {
          const row = track.current;
          const panel = pin.current;
          if (!row || !panel) return;
          if (context.conditions?.reduce) return;

          const distance = () => Math.max(0, row.scrollWidth - panel.clientWidth);
          if (distance() < 8) return;

          gsap.to(row, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
              trigger: panel,
              pin: true,
              scrub: 1,
              start: "top top",
              end: () => "+=" + distance(),
              invalidateOnRefresh: true,
              refreshPriority: 1,
            },
          });
        },
      );

      return () => motion.revert();
    },
    { scope: pin },
  );

  return (
    <section
      id="stills"
      ref={pin}
      data-stills-pin
      className="relative z-20 overflow-hidden"
    >
      <div className="section pt-20 pb-6">
        <p className="eyebrow mb-3">The stills</p>
        <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">Across the day</h2>
        <p className="mt-3 max-w-xl text-[var(--color-muted-foreground)]">Keep scrolling and the frames move across.</p>
      </div>
      <div ref={track} className="flex w-max items-end gap-4 px-6 pt-2 pb-10 sm:px-8">
        {recapPhotos.map((photo) => (
          <figure
            key={photo.src}
            className={cn(
              "relative shrink-0 overflow-hidden rounded-3xl border bg-black/40",
              frame[photo.role],
            )}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes={photo.role === "feature" ? "26rem" : "18rem"}
              className={cn("object-cover", "position" in photo && photo.position)}
            />
          </figure>
        ))}
      </div>
    </section>
  );
}
