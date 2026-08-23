import { useLayoutEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "../hooks/useScrollAnimation";

/**
 * Autonomy — the "72 HOURS" highlight. A huge number fades in against
 * black, then a circular sweep motif (three days / one rhythm) draws
 * around it as the section scrolls.
 */
export default function Autonomy() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      gsap.from(".auto-num", {
        opacity: 0,
        scale: reduced ? 1 : 1.3,
        duration: 1.6,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 55%" },
      });
      gsap.from(".auto-cap > *", {
        opacity: 0,
        y: 30,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 45%" },
      });

      if (reduced) return;

      // circular sweep draws in as we scroll
      const circle = root.current.querySelector(".auto-arc");
      const len = circle.getTotalLength();
      gsap.set(circle, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(circle, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top 70%",
          end: "bottom bottom",
          scrub: 1,
        },
      });
      gsap.to(".auto-rotor", {
        rotate: 220,
        transformOrigin: "50% 50%",
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, root);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      className="relative bg-ink min-h-[110svh] flex flex-col items-center justify-center overflow-hidden py-[16vh]"
    >
      {/* circular motif */}
      <svg
        className="absolute w-[min(90vw,760px)] aspect-square"
        viewBox="0 0 400 400"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="200"
          cy="200"
          r="185"
          stroke="rgba(241,238,231,0.06)"
          strokeWidth="1"
        />
        <circle
          className="auto-arc"
          cx="200"
          cy="200"
          r="185"
          stroke="#b7a477"
          strokeWidth="1.5"
          transform="rotate(-90 200 200)"
          strokeLinecap="round"
        />
        <g className="auto-rotor">
          <line
            x1="200"
            y1="200"
            x2="200"
            y2="40"
            stroke="rgba(183,164,119,0.4)"
            strokeWidth="1"
          />
          <circle cx="200" cy="40" r="3" fill="#b7a477" />
        </g>
      </svg>

      <div className="relative z-[2] text-center">
        <div className="auto-num display text-giant text-ivory leading-none">
          72
        </div>
        <div className="auto-cap mt-2">
          <div className="eyebrow text-brass">Hours of Autonomy</div>
          <p className="font-sans font-light text-ash mt-10 text-lg leading-relaxed">
            Three days. <br className="sm:hidden" />
            One uninterrupted rhythm.
          </p>
        </div>
      </div>
    </section>
  );
}
