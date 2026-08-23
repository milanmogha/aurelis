import { useLayoutEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "../hooks/useScrollAnimation";
import WatchRender from "./WatchRender";

/**
 * Hero — the first cinematic moment. The watch begins mostly hidden in
 * darkness, lit by a thin beam. On scroll the "camera" pushes in: the
 * watch scales & rises out of black while the title dissolves upward.
 */
export default function Hero() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      // Intro (after preloader): title + watch settle in
      const intro = gsap.timeline({ delay: 0.2 });
      intro
        .from(".hero-eyebrow", {
          opacity: 0,
          y: 20,
          duration: 1,
          ease: "power3.out",
        })
        .from(
          ".hero-line",
          {
            yPercent: 120,
            opacity: 0,
            duration: 1.3,
            ease: "power4.out",
            stagger: 0.12,
          },
          "-=0.6"
        )
        .from(
          ".hero-sub, .hero-scroll",
          { opacity: 0, y: 16, duration: 1, stagger: 0.15 },
          "-=0.7"
        )
        .fromTo(
          ".hero-watch",
          { opacity: 0, scale: 0.86, y: 40 },
          { opacity: 1, scale: 1, y: 0, duration: 1.8, ease: "power3.out" },
          0
        )
        .fromTo(
          ".hero-beam",
          { opacity: 0 },
          { opacity: 1, duration: 2 },
          0.3
        );

      if (reduced) return;

      // Scroll "camera" — scrubbed push-in
      const cam = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
          pin: false,
        },
      });
      cam
        .to(".hero-copy", { yPercent: -60, opacity: 0, ease: "none" }, 0)
        .to(
          ".hero-watch",
          { scale: 1.55, yPercent: 8, ease: "none" },
          0
        )
        .to(".hero-beam", { opacity: 0.15, ease: "none" }, 0)
        .to(".hero-vignette", { opacity: 1, ease: "none" }, 0);

      // subtle idle float on the watch
      gsap.to(".hero-watch", {
        y: "+=14",
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // scroll indicator pulse
      gsap.to(".scroll-dot", {
        y: 10,
        opacity: 0.2,
        duration: 1.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, root);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="top"
      className="relative h-[100svh] w-full overflow-hidden bg-ink vignette"
    >
      {/* Beam of light */}
      <div
        className="hero-beam absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 42%, rgba(183,164,119,0.14) 0%, rgba(8,8,8,0) 55%), linear-gradient(105deg, transparent 40%, rgba(241,238,231,0.06) 50%, transparent 60%)",
        }}
      />

      {/* Watch */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="hero-watch w-[min(78vw,540px)] aspect-[400/560] drop-shadow-[0_40px_80px_rgba(0,0,0,0.7)]">
          <WatchRender variant="steel" className="w-full h-full" />
        </div>
      </div>

      {/* Darkening vignette that intensifies on scroll */}
      <div
        className="hero-vignette absolute inset-0 pointer-events-none opacity-0"
        style={{
          background:
            "radial-gradient(120% 100% at 50% 50%, transparent 30%, rgba(8,8,8,0.9) 100%)",
        }}
      />

      {/* Copy */}
      <div className="hero-copy relative z-10 h-full flex flex-col items-center justify-center text-center px-6 pointer-events-none">
        <span className="hero-eyebrow eyebrow mb-8">AURELIS</span>
        <h1 className="display text-hero text-ivory">
          <span className="block overflow-hidden">
            <span className="hero-line block">TIME,</span>
          </span>
          <span className="block overflow-hidden">
            <span className="hero-line block text-brass">REFINED.</span>
          </span>
        </h1>
        <p className="hero-sub mt-8 font-sans font-light text-sm sm:text-base text-ash max-w-sm">
          An independent expression of modern horology.
        </p>
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10">
        <span className="label-xs text-ash">Scroll to discover</span>
        <span className="relative block w-px h-10 bg-ivory/15">
          <span className="scroll-dot absolute top-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-brass" />
        </span>
      </div>
    </section>
  );
}
