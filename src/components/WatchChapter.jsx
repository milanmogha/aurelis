import { useLayoutEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { gsap, ScrollTrigger } from "../hooks/useScrollAnimation";
import WatchRender from "./WatchRender";

/**
 * WatchChapter — reusable cinematic product chapter.
 * A sticky watch drifts + rotates subtly through a tall scroll track while
 * a chapter title, floating technical annotations, and a detail statement
 * arrive in sequence. Each chapter carries its own color temperature.
 *
 * onOpen(id) opens the product drawer.
 */
export default function WatchChapter({ watch, onOpen, reverse = false }) {
  const root = useRef(null);
  const t = watch.theme;

  useLayoutEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      // Chapter intro reveal
      gsap.from(".ch-intro > *", {
        opacity: 0,
        y: 40,
        duration: 1.2,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: { trigger: ".ch-intro", start: "top 75%" },
      });

      // Annotations reveal one by one as the watch scrolls
      gsap.utils.toArray(".ch-annotation").forEach((el, i) => {
        gsap.from(el, {
          opacity: 0,
          x: reverse ? 30 : -30,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".ch-stage",
            start: `top+=${i * 120} 65%`,
            toggleActions: "play none none reverse",
          },
        });
      });

      // Detail statement
      gsap.from(".ch-detail > *", {
        opacity: 0,
        y: 40,
        duration: 1.1,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: { trigger: ".ch-detail", start: "top 78%" },
      });

      if (reduced) return;

      // Scrubbed camera motion on the sticky watch
      gsap.fromTo(
        ".ch-watch",
        { scale: 0.92, rotate: reverse ? 4 : -4, yPercent: 6 },
        {
          scale: 1.05,
          rotate: reverse ? -3 : 3,
          yPercent: -6,
          ease: "none",
          scrollTrigger: {
            trigger: ".ch-stage",
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );

      // Traveling light beam across the watch
      gsap.to(".ch-beam", {
        xPercent: 120,
        ease: "none",
        scrollTrigger: {
          trigger: ".ch-stage",
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5,
        },
      });
    }, root);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [reverse]);

  return (
    <section
      ref={root}
      id={watch.id}
      className="relative scroll-mt-20 overflow-hidden"
      style={{ backgroundColor: t.bg }}
      aria-labelledby={`${watch.id}-title`}
    >
      {/* soft top/bottom fades for seamless chapter transitions */}
      <div
        className="absolute inset-x-0 top-0 h-[30vh] pointer-events-none z-[1]"
        style={{
          background: `linear-gradient(to bottom, #080808, ${t.bg}00)`,
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-[30vh] pointer-events-none z-[1]"
        style={{
          background: `linear-gradient(to top, #080808, ${t.bg}00)`,
        }}
      />

      {/* Chapter intro */}
      <div className="ch-intro relative z-[2] pt-[16vh] px-6 sm:px-10 lg:px-16 max-w-[1600px] mx-auto">
        <span className="eyebrow block mb-6" style={{ color: t.accent }}>
          {watch.chapter}
        </span>
        <div className="flex items-baseline gap-5 flex-wrap">
          <h2
            id={`${watch.id}-title`}
            className="display text-chapter"
            style={{ color: t.metal }}
          >
            {watch.name}
          </h2>
        </div>
        <p
          className="display text-[clamp(1.8rem,4.5vw,3.5rem)] mt-2 leading-[1.05]"
          style={{ color: t.accent }}
        >
          {watch.taglineLines.map((l, i) => (
            <span key={i} className="block">
              {l}
            </span>
          ))}
        </p>
      </div>

      {/* Sticky stage with annotations */}
      <div
        className={`ch-stage relative z-[2] mt-[6vh] flex ${
          reverse ? "lg:flex-row-reverse" : ""
        } flex-col lg:flex-row items-stretch`}
        style={{ minHeight: "180vh" }}
      >
        {/* Sticky watch column */}
        <div className="lg:w-1/2 relative">
          <div className="sticky top-0 h-[100svh] flex items-center justify-center overflow-hidden">
            {/* ambient glow */}
            <div
              className="absolute w-[70%] aspect-square rounded-full blur-3xl"
              style={{ background: t.glow }}
            />
            {/* traveling beam */}
            <div
              className="ch-beam absolute top-0 -left-1/3 h-full w-1/3 pointer-events-none"
              style={{
                background:
                  "linear-gradient(100deg, transparent, rgba(255,255,255,0.10), transparent)",
              }}
            />
            <div className="ch-watch relative w-[min(70vw,460px)] aspect-[400/560] drop-shadow-[0_40px_90px_rgba(0,0,0,0.7)]">
              <WatchRender variant={watch.variant} className="w-full h-full" />
            </div>
          </div>
        </div>

        {/* Annotations column */}
        <div className="lg:w-1/2 flex flex-col justify-center gap-[14vh] px-6 sm:px-10 lg:px-16 py-[12vh]">
          {watch.annotations.map((a, i) => (
            <div key={i} className="ch-annotation flex items-center gap-5">
              <span className="label-xs" style={{ color: t.accent }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span
                className="inline-block h-px w-10"
                style={{ background: t.accent, opacity: 0.5 }}
              />
              <span
                className="font-sans font-light text-[clamp(1.4rem,3vw,2.4rem)] tracking-wide"
                style={{ color: t.metal }}
              >
                {a}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Detail statement */}
      <div className="ch-detail relative z-[2] px-6 sm:px-10 lg:px-16 max-w-[1600px] mx-auto pb-[18vh]">
        <div
          className="hairline mb-16"
          style={{ opacity: 0.4 }}
        />
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <h3 className="lg:col-span-7 display text-statement" style={{ color: t.metal }}>
            {watch.id === "atlas-01" && (
              <>
                <span className="block">EVERY EDGE</span>
                <span className="block">HAS A PURPOSE.</span>
              </>
            )}
            {watch.id === "noir-02" && (
              <>
                <span className="block">SOME THINGS</span>
                <span className="block">DO NOT NEED</span>
                <span className="block">TO SHOUT.</span>
              </>
            )}
            {watch.id === "solaris-03" && (
              <>
                <span className="block">TIME</span>
                <span className="block">CHANGES</span>
                <span className="block">EVERYTHING.</span>
              </>
            )}
            {watch.id === "orbit-04" && (
              <>
                <span className="block">ENGINEERING</span>
                <span className="block">YOU CAN</span>
                <span className="block">WATCH BREATHE.</span>
              </>
            )}
          </h3>

          <div className="lg:col-span-5">
            <p
              className="font-sans font-light text-base leading-relaxed mb-10"
              style={{ color: t.accent }}
            >
              {watch.description}
            </p>
            <div className="flex items-center gap-8 flex-wrap">
              <span className="display text-4xl" style={{ color: t.metal }}>
                {watch.price}
              </span>
              <button
                onClick={() => onOpen(watch.id)}
                className="btn-ghost"
                data-cursor="cta"
                data-cursor-label="Open"
              >
                <span>Explore {watch.name}</span>
                <ArrowRight size={15} className="arrow" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
