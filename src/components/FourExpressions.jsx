import { useReveal } from "../hooks/useScrollAnimation";

/**
 * The bridge into the collection. Not four cards — a single statement
 * that sets up the chapters that follow.
 */
export default function FourExpressions() {
  const scope = useReveal(".will-reveal");

  return (
    <section
      ref={scope}
      id="collection"
      className="relative bg-ink py-[20vh] px-6 text-center scroll-mt-20"
    >
      <div className="mx-auto max-w-3xl">
        <span className="will-reveal eyebrow block mb-12">
          The Collection
        </span>
        <h2 className="display text-statement text-ivory">
          <span className="will-reveal block">FOUR EXPRESSIONS.</span>
          <span className="will-reveal block text-brass">ONE PHILOSOPHY.</span>
        </h2>
        <p className="will-reveal font-sans font-light text-sm text-ash mt-12 max-w-md mx-auto leading-relaxed">
          Four characters cut from a single language. Each one a chapter —
          discovered, not displayed.
        </p>
        <div className="will-reveal mt-16 flex items-center justify-center gap-6 label-xs text-ash">
          <span>01 Atlas</span>
          <span className="w-px h-3 bg-ivory/20" />
          <span>02 Noir</span>
          <span className="w-px h-3 bg-ivory/20" />
          <span>03 Solaris</span>
          <span className="w-px h-3 bg-ivory/20" />
          <span>04 Orbit</span>
        </div>
      </div>
    </section>
  );
}
