import { useReveal } from "../hooks/useScrollAnimation";
import { Eyebrow } from "./Primitives";

/**
 * Philosophy — a quiet editorial breath after the hero. Mostly black,
 * lots of air, text arriving slowly.
 */
export default function Philosophy() {
  const scope = useReveal(".will-reveal");

  return (
    <section
      ref={scope}
      className="relative bg-ink py-[22vh] px-6"
      aria-labelledby="philosophy-heading"
    >
      <div className="mx-auto max-w-4xl">
        <Eyebrow className="will-reveal block mb-16">
          The Philosophy
        </Eyebrow>

        <h2
          id="philosophy-heading"
          className="display text-statement text-ivory"
        >
          <span className="will-reveal block">WE BELIEVE</span>
          <span className="will-reveal block">TIME SHOULD</span>
          <span className="will-reveal block">BE FELT.</span>
        </h2>

        <p className="will-reveal display text-[clamp(2rem,5vw,4rem)] text-ash mt-10 italic font-light">
          Not simply read.
        </p>

        <div className="will-reveal hairline mt-24 mb-10" />

        <p className="will-reveal font-sans font-light text-base sm:text-lg leading-relaxed text-ash max-w-xl">
          AURELIS exists between precision and emotion — where engineering
          becomes something you can feel.
        </p>
      </div>
    </section>
  );
}
