import { useLayoutEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { gsap, ScrollTrigger } from "../hooks/useScrollAnimation";
import watches from "../data/watches";
import WatchRender from "./WatchRender";

/**
 * FinalReveal — the climax. The four watches drift across a dark field as
 * the closing lines arrive one at a time, resolving into the wordmark and
 * the two primary calls to action.
 */
export default function FinalReveal({ onOpen, lenis }) {
  const root = useRef(null);

  useLayoutEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      // closing lines cascade
      gsap.from(".fin-line", {
        opacity: 0,
        y: 50,
        duration: 1.4,
        ease: "power3.out",
        stagger: 0.4,
        scrollTrigger: { trigger: ".fin-copy", start: "top 70%" },
      });
      gsap.from(".fin-cta", {
        opacity: 0,
        y: 24,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: { trigger: ".fin-cta-row", start: "top 85%" },
      });

      if (reduced) return;

      // slow camera drift over the watch field
      gsap.utils.toArray(".fin-watch").forEach((el, i) => {
        gsap.fromTo(
          el,
          { yPercent: 12 + i * 4, opacity: 0.4 },
          {
            yPercent: -12 - i * 4,
            opacity: 0.9,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
            },
          }
        );
      });
    }, root);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  const scrollTo = (sel) => {
    const el = document.querySelector(sel);
    if (el && lenis) lenis.scrollTo(el, { duration: 1.8 });
    else el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={root}
      id="reveal"
      className="relative bg-ink min-h-[130svh] overflow-hidden flex items-center scroll-mt-20"
    >
      {/* drifting watch field */}
      <div className="absolute inset-0 pointer-events-none">
        {watches.map((w, i) => {
          const pos = [
            "left-[4%] top-[12%] w-[26vw] max-w-[300px]",
            "right-[6%] top-[20%] w-[20vw] max-w-[230px]",
            "left-[14%] bottom-[10%] w-[22vw] max-w-[260px]",
            "right-[12%] bottom-[6%] w-[28vw] max-w-[320px]",
          ][i];
          return (
            <div
              key={w.id}
              className={`fin-watch absolute aspect-[400/560] ${pos} blur-[1px] opacity-70`}
            >
              <WatchRender variant={w.variant} className="w-full h-full" />
            </div>
          );
        })}
      </div>

      {/* deep vignette so text stays legible */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(90% 80% at 50% 50%, rgba(8,8,8,0.55) 0%, rgba(8,8,8,0.9) 70%)",
        }}
      />

      <div className="fin-copy relative z-[2] w-full text-center px-6">
        <p className="fin-line display text-[clamp(2rem,6vw,5rem)] text-ivory leading-[1.05]">
          Time is not measured.
        </p>
        <p className="fin-line display text-[clamp(2rem,6vw,5rem)] text-ash italic leading-[1.05] mt-2">
          It is experienced.
        </p>

        <div className="fin-line mt-16">
          <span className="display text-[clamp(3rem,11vw,9rem)] tracking-[0.14em] text-ivory block">
            AURELIS
          </span>
          <span className="eyebrow text-brass block mt-4">Time, Refined.</span>
        </div>

        <div className="fin-cta-row mt-16 flex flex-col sm:flex-row items-center justify-center gap-5">
          <button
            onClick={() => scrollTo("#the-collection")}
            className="fin-cta btn-ghost"
            data-cursor="cta"
            data-cursor-label="Go"
          >
            <span>Explore the Collection</span>
            <ArrowRight size={15} className="arrow" strokeWidth={1.5} />
          </button>
          <button
            onClick={() => scrollTo("#journal")}
            className="fin-cta link-underline label-xs text-ivory/80"
            data-cursor="hover"
          >
            Discover the Atelier
          </button>
        </div>
      </div>
    </section>
  );
}
