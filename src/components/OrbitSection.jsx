import { useLayoutEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { gsap, ScrollTrigger } from "../hooks/useScrollAnimation";
import { watchById } from "../data/watches";
import WatchRender from "./WatchRender";

/**
 * OrbitSection — the technical masterpiece. A pinned scroll section where
 * the watch holds center while layered mechanical labels are revealed and
 * the movement is exposed. Layered 2D cinematic effect (no fragile 3D).
 */
export default function OrbitSection({ onOpen }) {
  const watch = watchById("orbit-04");
  const t = watch.theme;
  const root = useRef(null);

  const labels = [
    { text: "AURELIS A04", side: "left", top: "24%" },
    { text: "38 JEWELS", side: "right", top: "36%" },
    { text: "72 HOURS", side: "left", top: "58%" },
    { text: "28,800 VPH", side: "right", top: "66%" },
    { text: "AUTOMATIC", side: "left", top: "80%" },
  ];

  useLayoutEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;

    const ctx = gsap.context(() => {
      gsap.from(".orbit-intro > *", {
        opacity: 0,
        y: 40,
        duration: 1.2,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: { trigger: ".orbit-intro", start: "top 75%" },
      });

      // Continuous movement rotation — created paused and only allowed to run
      // while the section is actually on screen (saves CPU/battery on mobile).
      const spin =
        reduced
          ? null
          : gsap.to(".orbit-gear-spin", {
              rotate: 360,
              duration: 40,
              repeat: -1,
              ease: "none",
              transformOrigin: "50% 50%",
              paused: true,
            });
      if (spin) {
        ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => (self.isActive ? spin.play() : spin.pause()),
        });
      }

      // Full-motion (phone, tablet & desktop): the pinned teardown.
      // The pin distance is a touch shorter on small screens so the section
      // doesn't hold the viewport hostage for too long on a phone.
      if (!reduced) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: ".orbit-pin",
            start: "top top",
            end: isDesktop ? "+=250%" : "+=180%",
            pin: ".orbit-inner",
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.to(".orbit-watch", { scale: 1.15, duration: 1 }, 0)
          .to(".orbit-ring", { rotate: 30, opacity: 0.5, duration: 1 }, 0)
          .fromTo(
            ".orbit-glass",
            { opacity: 0.5 },
            { opacity: 0.1, duration: 0.5 },
            0
          );

        labels.forEach((_, i) => {
          tl.fromTo(
            `.orbit-label-${i}`,
            { opacity: 0, x: labels[i].side === "left" ? -40 : 40 },
            { opacity: 1, x: 0, duration: 0.4 },
            0.15 + i * 0.15
          );
        });
      } else {
        // Reduced-motion: no pin. The watch stays put and the labels
        // simply fade in as the section scrolls into view.
        gsap.set(".orbit-glass", { opacity: 0.2 });
        labels.forEach((_, i) => {
          gsap.fromTo(
            `.orbit-label-${i}`,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: "power2.out",
              scrollTrigger: {
                trigger: `.orbit-label-${i}`,
                start: "top 90%",
              },
            }
          );
        });
      }
    }, root);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="orbit-04"
      className="relative scroll-mt-20 overflow-hidden"
      style={{ backgroundColor: t.bg }}
      aria-labelledby="orbit-title"
    >
      <div
        className="absolute inset-x-0 top-0 h-[30vh] pointer-events-none z-[1]"
        style={{ background: `linear-gradient(to bottom, #080808, ${t.bg}00)` }}
      />

      <div className="orbit-intro relative z-[2] pt-[16vh] px-6 sm:px-10 lg:px-16 max-w-[1600px] mx-auto text-center">
        <span className="eyebrow block mb-6" style={{ color: t.accent }}>
          {watch.chapter}
        </span>
        <h2
          id="orbit-title"
          className="display text-chapter"
          style={{ color: t.metal }}
        >
          {watch.name}
        </h2>
        <p
          className="display text-[clamp(1.8rem,4.5vw,3.5rem)] mt-2 leading-[1.05]"
          style={{ color: t.accent }}
        >
          The Mechanics of Motion.
        </p>
      </div>

      {/* Pinned teardown */}
      <div className="orbit-pin relative">
        <div className="orbit-inner relative h-[100svh] w-full flex items-center justify-center overflow-hidden">
          <div
            className="absolute w-[60%] aspect-square rounded-full blur-3xl"
            style={{ background: t.glow }}
          />
          {/* rotating technical ring */}
          <div
            className="orbit-ring absolute w-[min(86vw,620px)] aspect-square rounded-full border pointer-events-none"
            style={{ borderColor: `${t.accent}30` }}
          >
            <div
              className="absolute inset-6 rounded-full border-dashed border"
              style={{ borderColor: `${t.accent}20` }}
            />
          </div>

          {/* watch + spinning movement overlay */}
          <div className="orbit-watch relative w-[min(72vw,440px)] aspect-[400/560] drop-shadow-[0_40px_90px_rgba(0,0,0,0.8)]">
            <div className="orbit-gear-spin absolute inset-0">
              <WatchRender
                variant="orbit"
                className="w-full h-full"
                glassGlare={false}
                strap={false}
              />
            </div>
            {/* static strap + glass layer on top for depth */}
            <div className="orbit-glass absolute inset-0 pointer-events-none">
              <WatchRender
                variant="orbit"
                className="w-full h-full opacity-40"
                showMovement={false}
              />
            </div>
          </div>

          {/* Technical labels */}
          {labels.map((l, i) => (
            <div
              key={i}
              className={`orbit-label orbit-label-${i} absolute flex items-center gap-3 ${
                l.side === "left"
                  ? "left-6 sm:left-16 text-left"
                  : "right-6 sm:right-16 text-right flex-row-reverse"
              }`}
              style={{ top: l.top }}
            >
              <span
                className="inline-block h-px w-8 sm:w-16"
                style={{ background: t.accent, opacity: 0.5 }}
              />
              <span
                className="font-sans font-light text-sm sm:text-lg tracking-[0.15em]"
                style={{ color: t.metal }}
              >
                {l.text}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Detail + CTA */}
      <div className="relative z-[2] px-6 sm:px-10 lg:px-16 max-w-[1600px] mx-auto py-[16vh]">
        <div className="hairline mb-16" style={{ opacity: 0.4 }} />
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <h3
            className="lg:col-span-7 display text-statement"
            style={{ color: t.metal }}
          >
            <span className="block">ENGINEERING</span>
            <span className="block">YOU CAN</span>
            <span className="block">WATCH BREATHE.</span>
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
