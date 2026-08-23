import { useLayoutEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { gsap, ScrollTrigger } from "../hooks/useScrollAnimation";
import watches from "../data/watches";
import WatchRender from "./WatchRender";

/**
 * CollectionReveal — brings all four watches together in an art-directed,
 * intentionally uneven composition (not four equal cards). Hovering a watch
 * lifts it, reveals its name/tagline, and warms the whole section toward
 * that watch's color temperature.
 */

// bespoke placement per watch — offset, scaled, overlapping
const LAYOUT = [
  { col: "md:col-span-6", size: "w-[min(80vw,460px)]", offset: "md:mt-0" },
  { col: "md:col-span-6", size: "w-[min(60vw,340px)]", offset: "md:mt-[22vh]" },
  { col: "md:col-span-6", size: "w-[min(64vw,380px)]", offset: "md:-mt-[10vh]" },
  { col: "md:col-span-6", size: "w-[min(72vw,420px)]", offset: "md:mt-[12vh]" },
];

export default function CollectionReveal({ onOpen }) {
  const root = useRef(null);
  const [active, setActive] = useState(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".col-head > *", {
        opacity: 0,
        y: 40,
        duration: 1.1,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: ".col-head", start: "top 78%" },
      });
      gsap.utils.toArray(".col-item").forEach((el, i) => {
        gsap.from(el, {
          opacity: 0,
          y: 70,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });
    }, root);
    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  const activeTheme = active
    ? watches.find((w) => w.id === active)?.theme
    : null;

  return (
    <section
      ref={root}
      id="the-collection"
      className="relative py-[18vh] px-6 sm:px-10 lg:px-16 overflow-hidden transition-colors duration-700 scroll-mt-20"
      style={{ backgroundColor: activeTheme ? activeTheme.bg : "#080808" }}
      aria-labelledby="collection-summary-heading"
    >
      {/* ambient glow shifts to active watch */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-700"
        style={{
          opacity: active ? 1 : 0,
          background: activeTheme
            ? `radial-gradient(60% 60% at 50% 40%, ${activeTheme.glow}, transparent 70%)`
            : "none",
        }}
      />

      <div className="relative z-[2] max-w-[1600px] mx-auto">
        <div className="col-head text-center mb-24">
          <span className="eyebrow block mb-6">The Collection</span>
          <h2
            id="collection-summary-heading"
            className="display text-statement text-ivory"
          >
            <span className="block">FOUR WATCHES.</span>
            <span className="block">FOUR CHARACTERS.</span>
            <span className="block text-brass">ONE AURELIS.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-12 gap-y-16 md:gap-y-4 items-center">
          {watches.map((w, i) => {
            const L = LAYOUT[i];
            return (
              <div
                key={w.id}
                className={`col-item flex ${
                  i % 2 === 0 ? "md:justify-start" : "md:justify-end"
                } justify-center ${L.col} ${L.offset}`}
              >
                <button
                  onMouseEnter={() => setActive(w.id)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(w.id)}
                  onBlur={() => setActive(null)}
                  onClick={() => onOpen(w.id)}
                  className="group relative text-left"
                  data-cursor="cta"
                  data-cursor-label="Explore"
                  aria-label={`Explore ${w.name} — ${w.tagline}`}
                >
                  <div
                    className={`${L.size} aspect-[400/560] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05] group-focus-visible:scale-[1.05] drop-shadow-[0_30px_70px_rgba(0,0,0,0.7)]`}
                  >
                    <WatchRender variant={w.variant} className="w-full h-full" />
                  </div>

                  {/* hover meta */}
                  <div className="mt-6 md:absolute md:bottom-6 md:left-6 md:mt-0 transition-all duration-500 md:opacity-0 md:translate-y-3 md:group-hover:opacity-100 md:group-hover:translate-y-0 md:group-focus-visible:opacity-100 md:group-focus-visible:translate-y-0">
                    <span className="label-xs text-brass">{w.index}</span>
                    <h3 className="display text-4xl text-ivory mt-1">
                      {w.name}
                    </h3>
                    <p className="font-sans font-light text-sm text-ash mt-1">
                      {w.tagline}
                    </p>
                    <span className="inline-flex items-center gap-2 label-xs text-ivory mt-4">
                      Explore
                      <ArrowRight
                        size={13}
                        strokeWidth={1.5}
                        className="transition-transform duration-500 group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
