import { useLayoutEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "../hooks/useScrollAnimation";
import WatchRender from "./WatchRender";

/**
 * Details — an immersive, asymmetric macro gallery. Each tile crops into
 * a different region of a WatchRender (dial, crown, movement…) via scale +
 * translate, with subtle scroll parallax. Full/half/offset sizing keeps
 * the composition editorial rather than grid-like.
 */

const TILES = [
  { part: "Dial", variant: "steel", zoom: 2.1, ox: 0, oy: -4, span: "md:col-span-7", ratio: "aspect-[16/10]" },
  { part: "Crown", variant: "steel", zoom: 3.4, ox: -34, oy: 0, span: "md:col-span-5", ratio: "aspect-[16/10]" },
  { part: "Movement", variant: "orbit", zoom: 2.2, ox: 0, oy: -2, span: "md:col-span-5 md:mt-16", ratio: "aspect-[3/4]" },
  { part: "Hands", variant: "noir", zoom: 2.8, ox: 0, oy: -6, span: "md:col-span-7", ratio: "aspect-[16/11]" },
  { part: "Case", variant: "solaris", zoom: 1.7, ox: 22, oy: -2, span: "md:col-span-7", ratio: "aspect-[16/11]" },
  { part: "Strap", variant: "solaris", zoom: 2.0, ox: 0, oy: 34, span: "md:col-span-5", ratio: "aspect-[3/4]" },
];

export default function Details() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      gsap.from(".det-head > *", {
        opacity: 0,
        y: 40,
        duration: 1.1,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: ".det-head", start: "top 78%" },
      });

      gsap.utils.toArray(".det-tile").forEach((tile) => {
        gsap.from(tile, {
          opacity: 0,
          y: 60,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: tile, start: "top 88%" },
        });
        if (reduced) return;
        const inner = tile.querySelector(".det-inner");
        gsap.fromTo(
          inner,
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: tile,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      });
    }, root);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      className="relative bg-ink py-[18vh] px-6 sm:px-10 lg:px-16"
      aria-labelledby="details-heading"
    >
      <div className="max-w-[1600px] mx-auto">
        <div className="det-head mb-20">
          <span className="eyebrow block mb-6">The Details</span>
          <h2
            id="details-heading"
            className="display text-statement text-ivory max-w-3xl"
          >
            <span className="block">EVERY EDGE</span>
            <span className="block text-brass">HAS A PURPOSE.</span>
          </h2>
          <p className="font-sans font-light text-sm text-ash mt-8 max-w-md leading-relaxed">
            Brushed planes meet polished transitions to create a case that
            changes character with every movement of light.
          </p>
        </div>

        <div className="grid md:grid-cols-12 gap-5 lg:gap-7">
          {TILES.map((t, i) => (
            <figure
              key={i}
              className={`det-tile relative overflow-hidden bg-ink-2 ${t.span} ${t.ratio}`}
              data-cursor="hover"
            >
              <div className="det-inner absolute inset-[-12%] flex items-center justify-center">
                <div
                  className="w-full h-full flex items-center justify-center"
                  style={{
                    transform: `scale(${t.zoom}) translate(${t.ox}%, ${t.oy}%)`,
                  }}
                >
                  <WatchRender
                    variant={t.variant}
                    className="w-full h-full"
                    strap={t.part === "Strap"}
                  />
                </div>
              </div>
              <div className="absolute inset-0 vignette pointer-events-none" />
              <figcaption className="absolute bottom-4 left-5 label-xs text-ivory/70 z-[2]">
                {String(i + 1).padStart(2, "0")} — {t.part}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
