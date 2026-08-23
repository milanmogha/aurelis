import { useLayoutEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "../hooks/useScrollAnimation";
import MacroScene from "./MacroScene";

/**
 * Materials — a pinned horizontal storytelling section.
 * The section pins and the four materials scroll sideways as you scroll
 * down. Runs on phones, tablets and desktop alike (Lenis syncTouch keeps
 * the pin smooth on touch); only reduced-motion falls back to a clean
 * vertical stack. Panels are procedural macro scenes — swap for
 * photography via src/assets/README.md.
 */

const MATERIALS = [
  {
    label: "Steel",
    spec: "316L Stainless Steel",
    copy: "Corrosion-resistant, endlessly refinishable. The architectural backbone of ATLAS.",
    scene: "steel",
    text: "#0c0c0c",
  },
  {
    label: "Titanium",
    spec: "Grade 5 Titanium",
    copy: "Lighter than steel, stronger by weight. Warm to the skin, cold to the eye.",
    scene: "titanium",
    text: "#f1eee7",
  },
  {
    label: "Sapphire",
    spec: "Scratch-resistant Crystal",
    copy: "Second only to diamond in hardness. A window that refuses to age.",
    scene: "sapphire",
    text: "#dfeaf0",
  },
  {
    label: "Leather",
    spec: "Hand-finished Italian Leather",
    copy: "Vegetable-tanned, edge-painted, stitched by hand. It ages the way you do.",
    scene: "leather",
    text: "#f3e6d4",
  },
];

export default function Materials() {
  const root = useRef(null);
  const track = useRef(null);
  const [reduced] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useLayoutEffect(() => {
    if (reduced) return;

    const ctx = gsap.context(() => {
      const distance = () =>
        Math.max(0, track.current.scrollWidth - window.innerWidth);

      // Pin the section and translate the track sideways as we scroll down.
      const horizontal = gsap.to(track.current, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => "+=" + distance(),
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Reveal each panel's copy as it slides into view (driven by the
      // horizontal container animation, so it works in horizontal space).
      gsap.utils.toArray(".mat-panel").forEach((p) => {
        const copy = p.querySelector(".mat-reveal");
        if (!copy) return;
        gsap.from(copy, {
          opacity: 0,
          y: 40,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: p,
            containerAnimation: horizontal,
            start: "left 78%",
            toggleActions: "play none none reverse",
          },
        });
      });
    }, root);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [reduced]);

  const Panel = ({ m, i }) => (
    <div className="mat-reveal">
      <div className="relative aspect-[5/4] sm:aspect-[4/3] w-full overflow-hidden mb-7 bg-ink-2">
        <MacroScene variant={m.scene} className="absolute inset-0 w-full h-full" />
        <div className="absolute inset-0 vignette" />
        <span
          className="absolute bottom-5 left-6 display text-6xl z-[2]"
          style={{ color: m.text, opacity: 0.9 }}
        >
          {String(i + 1).padStart(2, "0")}
        </span>
      </div>
      <h3 className="font-serif text-4xl text-ivory uppercase tracking-wide">
        {m.label}
      </h3>
      <p className="label-xs text-brass mt-3">{m.spec}</p>
      <p className="font-sans font-light text-sm text-ash mt-5 max-w-sm leading-relaxed">
        {m.copy}
      </p>
    </div>
  );

  // Reduced-motion: simple, accessible vertical stack.
  if (reduced) {
    return (
      <section
        ref={root}
        className="relative bg-ink overflow-hidden py-[16vh] px-6 sm:px-10 lg:px-16"
        aria-labelledby="materials-heading"
      >
        <div className="max-w-[1600px] mx-auto">
          <span className="eyebrow block mb-6">The Materials</span>
          <h2 id="materials-heading" className="display text-statement text-ivory mb-16">
            <span className="block">MATERIAL</span>
            <span className="block text-brass">MATTERS.</span>
          </h2>
          <div className="grid sm:grid-cols-2 gap-10">
            {MATERIALS.map((m, i) => (
              <div key={m.label} className="mat-panel">
                <Panel m={m} i={i} />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={root}
      className="relative bg-ink overflow-hidden"
      aria-labelledby="materials-heading"
    >
      <div
        ref={track}
        className="flex h-[100svh] items-center will-change-transform"
      >
        {/* intro / heading panel (scrolls in as the first card) */}
        <div className="mat-panel flex-shrink-0 w-[86vw] sm:w-[58vw] lg:w-[40vw] px-6 sm:px-10 lg:px-16">
          <span className="eyebrow block mb-6">The Materials</span>
          <h2 id="materials-heading" className="display text-statement text-ivory">
            <span className="block">MATERIAL</span>
            <span className="block text-brass">MATTERS.</span>
          </h2>
          <p className="font-sans font-light text-sm text-ash mt-8 max-w-xs leading-relaxed">
            Four substances, chosen for how they meet time — and the hand.
          </p>
        </div>

        {MATERIALS.map((m, i) => (
          <div
            key={m.label}
            className="mat-panel flex-shrink-0 w-[80vw] sm:w-[52vw] lg:w-[38vw] px-6 sm:px-8 lg:px-10"
          >
            <Panel m={m} i={i} />
          </div>
        ))}

        {/* trailing spacer so the last panel can reach center */}
        <div className="flex-shrink-0 w-[12vw]" aria-hidden="true" />
      </div>
    </section>
  );
}
