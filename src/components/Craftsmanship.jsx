import { useReveal } from "../hooks/useScrollAnimation";
import MacroScene from "./MacroScene";

/**
 * Craftsmanship — the people & process behind the objects.
 * Editorial captioned steps over procedural macro "photography"
 * (movement, polishing, regulation). Swap the <MacroScene> for real
 * imagery later — see src/assets/README.md.
 */

const STEPS = [
  {
    n: "01",
    title: "Assembly",
    copy: "Every movement begins as a collection of precisely finished components.",
    scene: "gears",
  },
  {
    n: "02",
    title: "Finishing",
    copy: "Surfaces are polished, brushed and inspected by hand.",
    scene: "polish",
  },
  {
    n: "03",
    title: "Regulation",
    copy: "Every movement is tuned for precision before leaving the atelier.",
    scene: "balance",
  },
];

export default function Craftsmanship() {
  const scope = useReveal(".will-reveal");

  return (
    <section
      ref={scope}
      id="craft"
      className="relative bg-ink py-[18vh] px-6 sm:px-10 lg:px-16 scroll-mt-20"
      aria-labelledby="craft-heading"
    >
      <div className="max-w-[1600px] mx-auto">
        <span className="will-reveal eyebrow block mb-10">
          The Craft
        </span>
        <h2 id="craft-heading" className="display text-statement text-ivory">
          <span className="will-reveal block">MADE BY HAND.</span>
          <span className="will-reveal block text-brass">FINISHED BY EYE.</span>
        </h2>

        <div className="mt-24 grid gap-16 md:gap-10 md:grid-cols-3">
          {STEPS.map((s) => (
            <article key={s.n} className="will-reveal group">
              <div
                className="craft-visual relative aspect-[4/5] w-full overflow-hidden mb-8 bg-ink-2"
                data-cursor="hover"
              >
                <MacroScene
                  variant={s.scene}
                  className="absolute inset-0 w-full h-full transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
                <div className="absolute inset-0 vignette" />
                <span className="absolute top-5 left-5 display text-6xl text-ivory/30 z-[2]">
                  {s.n}
                </span>
              </div>
              <div className="flex items-baseline gap-4">
                <span className="label-xs text-ash">{s.n} /</span>
                <h3 className="font-serif text-2xl text-ivory tracking-wide uppercase">
                  {s.title}
                </h3>
              </div>
              <p className="font-sans font-light text-sm text-ash mt-4 leading-relaxed max-w-xs">
                {s.copy}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
