import { useLayoutEffect, useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Detect prefers-reduced-motion (reactive). */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

/**
 * useGsapContext — scopes a GSAP context to a ref so all animations
 * created inside are automatically reverted on unmount.
 * The callback receives (self, reduced).
 */
export function useGsapContext(setup, deps = []) {
  const scope = useRef(null);
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useLayoutEffect(() => {
    if (!scope.current) return;
    const ctx = gsap.context((self) => setup(self, reduced), scope);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return scope;
}

/**
 * Simple reveal — fades + rises elements matching `selector` within scope
 * as they enter the viewport. Honors reduced motion (fade only).
 */
export function useReveal(selector = ".will-reveal", options = {}) {
  return useGsapContext((self, reduced) => {
    const els = self.selector(selector);
    els.forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: reduced ? 0 : 40 },
        {
          opacity: 1,
          y: 0,
          duration: reduced ? 0.6 : 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: options.start || "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    });
  }, []);
}

export { gsap, ScrollTrigger };
