import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

/**
 * Cinematic preloader: black screen, centered AURELIS wordmark,
 * EST. 2026, and a thin loading line that completes before the
 * whole overlay lifts to reveal the hero. Calls onDone when gone.
 */
export default function Preloader({ onDone }) {
  const root = useRef(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setHidden(true);
          onDone?.();
        },
      });

      if (reduced) {
        tl.set(".pl-letter", { opacity: 1, y: 0 })
          .set(".pl-meta, .pl-track", { opacity: 1 })
          .to(".pl-bar", { scaleX: 1, duration: 0.6 })
          .to(root.current, { autoAlpha: 0, duration: 0.5 }, "+=0.2");
        return;
      }

      tl.set(root.current, { autoAlpha: 1 })
        .from(".pl-letter", {
          y: 34,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          stagger: 0.07,
        })
        .from(
          ".pl-meta",
          { opacity: 0, duration: 0.8 },
          "-=0.5"
        )
        .fromTo(
          ".pl-bar",
          { scaleX: 0 },
          { scaleX: 1, duration: 1.4, ease: "power2.inOut" },
          "-=0.6"
        )
        .to(".pl-word, .pl-meta, .pl-track", {
          opacity: 0,
          y: -14,
          duration: 0.7,
          ease: "power2.in",
        })
        .to(
          root.current,
          {
            yPercent: -100,
            duration: 1.1,
            ease: "expo.inOut",
          },
          "-=0.2"
        );
    }, root);

    return () => ctx.revert();
  }, [onDone]);

  if (hidden) return null;

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[80] bg-ink flex flex-col items-center justify-center"
      style={{ visibility: "hidden" }}
      aria-hidden="true"
    >
      <div className="pl-word flex items-center overflow-hidden">
        {"AURELIS".split("").map((c, i) => (
          <span
            key={i}
            className="pl-letter display text-[clamp(2.5rem,9vw,5.5rem)] tracking-[0.16em] text-ivory"
          >
            {c}
          </span>
        ))}
      </div>
      <span className="pl-meta label-xs text-ash mt-6 tracking-[0.5em]">
        EST. 2026
      </span>
      <div className="pl-track mt-14 h-px w-[min(320px,60vw)] bg-ivory/12 overflow-hidden">
        <div className="pl-bar h-full w-full bg-brass origin-left" />
      </div>
    </div>
  );
}
