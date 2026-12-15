"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { recapClips } from "@/data/recap";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function RecapMedia() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const motion = gsap.matchMedia();

      motion.add(
        {
          reduce: "(prefers-reduced-motion: reduce)",
          desktop: "(min-width: 1024px)",
          mobile: "(max-width: 1023px)",
        },
        (context) => {
          const pieces = gsap.utils.toArray<HTMLElement>("[data-recap]");
          if (context.conditions?.reduce) {
            gsap.set(pieces, { autoAlpha: 1, x: 0, y: 0, rotation: 0, scale: 1 });
            return;
          }

          const travel = context.conditions?.desktop ? 1 : 0.55;
          const clips = gsap.utils.toArray<HTMLElement>("[data-recap='clip']", root.current);
          const gamesTrigger = root.current?.querySelector("[data-recap-games]");

          gsap.fromTo(
            clips,
            { y: 40 * travel, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.7,
              stagger: 0.08,
              ease: "power3.out",
              scrollTrigger: {
                trigger: gamesTrigger,
                start: "top 75%",
                once: true,
              },
            },
          );
        },
      );

      return () => motion.revert();
    },
    { scope: root },
  );

  return (
    <section id="recap" ref={root} className="section overflow-hidden py-20 sm:py-28">
      <div data-enter="reveal" className="mb-10 max-w-xl">
        <p className="eyebrow mb-3">The day</p>
        <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">Frames from the floor</h2>
        <p className="mt-3 text-[var(--color-muted-foreground)]">Clips from the gaming rooms.</p>
      </div>

      <div data-recap-games>
        <p className="mb-4 text-xs font-semibold tracking-[0.18em] text-[var(--color-muted-foreground)] uppercase">
          The games
        </p>
        <div className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2">
          {recapClips.map((clip) => (
            <figure key={clip.src} data-recap="clip" className="w-[17rem] shrink-0 snap-center sm:w-80">
              <div className="overflow-hidden rounded-3xl border border-[var(--color-border)] bg-black">
                <video
                  className="aspect-video w-full object-cover"
                  controls
                  playsInline
                  preload="metadata"
                  poster={clip.poster}
                  aria-label={clip.label}
                >
                  <source src={clip.src} type="video/mp4" />
                </video>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
