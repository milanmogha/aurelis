import { ArrowRight } from "lucide-react";
import { useReveal } from "../hooks/useScrollAnimation";
import MacroScene from "./MacroScene";

/**
 * Journal — a quiet editorial coda. Three short "field notes" that lend the
 * fictional brand a little real-world credibility without turning into a blog.
 * Purely presentational; entries are static demo content.
 */

const ENTRIES = [
  {
    kind: "Atelier",
    date: "June 2026",
    title: "The Weight of a Single Degree",
    copy: "Why regulation is measured in fractions of a second, and why our regulators still trust the eye over the screen.",
    scene: "balance",
    accent: "#b7a477",
  },
  {
    kind: "Design",
    date: "May 2026",
    title: "Drawing the ATLAS Case",
    copy: "Forty-one revisions to arrive at a lug that disappears on the wrist. A study in restraint.",
    scene: "polish",
    accent: "#9aa6ac",
  },
  {
    kind: "Materials",
    date: "April 2026",
    title: "In Praise of Patina",
    copy: "Italian leather is not finished when it leaves the atelier. It is finished by the years that follow.",
    scene: "leather",
    accent: "#d8b878",
  },
];

export default function Journal() {
  const scope = useReveal(".will-reveal");

  return (
    <section
      ref={scope}
      id="journal"
      className="relative bg-ink py-[18vh] px-6 sm:px-10 lg:px-16 scroll-mt-20"
      aria-labelledby="journal-heading"
    >
      <div className="max-w-[1600px] mx-auto">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-20">
          <div>
            <span className="will-reveal eyebrow block mb-6">The Journal</span>
            <h2
              id="journal-heading"
              className="will-reveal display text-statement text-ivory"
            >
              <span className="block">NOTES FROM</span>
              <span className="block text-brass">THE ATELIER.</span>
            </h2>
          </div>
          <p className="will-reveal font-sans font-light text-sm text-ash max-w-xs leading-relaxed">
            Occasional writing on horology, design and the slow work of making
            objects meant to outlast us.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {ENTRIES.map((e) => (
            <article
              key={e.title}
              className="will-reveal group cursor-pointer"
              data-cursor="hover"
            >
              <div className="relative aspect-[4/3] overflow-hidden mb-7 bg-ink-2">
                <MacroScene
                  variant={e.scene}
                  className="absolute inset-0 w-full h-full transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
                <div className="absolute inset-0 vignette" />
                <span className="absolute top-5 left-5 label-xs text-ivory/80 z-[2]">
                  {e.kind}
                </span>
                <span className="absolute bottom-5 left-5 label-xs text-ivory/60 z-[2]">
                  {e.date}
                </span>
              </div>
              <h3 className="font-serif text-2xl text-ivory leading-snug mb-3 transition-colors group-hover:text-brass">
                {e.title}
              </h3>
              <p className="font-sans font-light text-sm text-ash leading-relaxed mb-5">
                {e.copy}
              </p>
              <span className="inline-flex items-center gap-2 label-xs text-ivory/70 group-hover:text-ivory transition-colors">
                Read
                <ArrowRight
                  size={13}
                  strokeWidth={1.5}
                  className="transition-transform duration-500 group-hover:translate-x-1"
                />
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
