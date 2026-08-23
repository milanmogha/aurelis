import { useCallback, useEffect, useState } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "./hooks/useScrollAnimation";

import Preloader from "./components/Preloader";
import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Philosophy from "./components/Philosophy";
import FourExpressions from "./components/FourExpressions";
import AtlasSection from "./components/AtlasSection";
import Interlude from "./components/Interlude";
import NoirSection from "./components/NoirSection";
import SolarisSection from "./components/SolarisSection";
import OrbitSection from "./components/OrbitSection";
import Autonomy from "./components/Autonomy";
import Craftsmanship from "./components/Craftsmanship";
import Materials from "./components/Materials";
import Details from "./components/Details";
import CollectionReveal from "./components/CollectionReveal";
import Specifications from "./components/Specifications";
import Journal from "./components/Journal";
import FinalReveal from "./components/FinalReveal";
import Footer from "./components/Footer";
import ProductDrawer from "./components/ProductDrawer";

export default function App() {
  const [ready, setReady] = useState(false);
  const [activeWatch, setActiveWatch] = useState(null);
  // Kept in state (not a ref) so children re-render once the instance exists
  // and receive the real Lenis — a ref mutation would leave them holding null.
  const [lenis, setLenis] = useState(null);

  // ---- Lenis smooth scroll <-> GSAP ScrollTrigger bridge ----
  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduced) {
      // No smooth-scroll hijack under reduced motion.
      ScrollTrigger.refresh();
      return;
    }

    const lenisInstance = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      // Drive touch through Lenis too, so pinned/scrubbed ScrollTriggers
      // (Materials horizontal, Orbit teardown, sticky chapters) stay smooth
      // on phones & tablets instead of jittering against native momentum.
      syncTouch: true,
      syncTouchLerp: 0.09,
      touchInertiaMultiplier: 18,
    });
    setLenis(lenisInstance);

    lenisInstance.on("scroll", ScrollTrigger.update);

    const raf = (time) => lenisInstance.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    ScrollTrigger.refresh();

    return () => {
      gsap.ticker.remove(raf);
      lenisInstance.destroy();
      setLenis(null);
    };
  }, []);

  // Fonts load asynchronously and change text metrics, which shifts every
  // element's position and invalidates ScrollTrigger's cached start/end.
  // Refresh once fonts are ready and again on full window load.
  useEffect(() => {
    let cancelled = false;
    const refresh = () => !cancelled && ScrollTrigger.refresh();

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        // double rAF so the browser has painted the reflowed text first
        requestAnimationFrame(() => requestAnimationFrame(refresh));
      });
    }
    window.addEventListener("load", refresh);
    return () => {
      cancelled = true;
      window.removeEventListener("load", refresh);
    };
  }, []);

  // Refresh again once the intro completes and the layout is final.
  useEffect(() => {
    if (!ready) return;
    const t1 = setTimeout(() => ScrollTrigger.refresh(), 250);
    const t2 = setTimeout(() => ScrollTrigger.refresh(), 900);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [ready]);

  const openWatch = useCallback((id) => setActiveWatch(id), []);
  const closeWatch = useCallback(() => setActiveWatch(null), []);

  return (
    <>
      <a href="#top" className="skip-link">
        Skip to content
      </a>

      <Preloader onDone={() => setReady(true)} />
      <CustomCursor />
      <div className="grain" aria-hidden="true" />

      <Navbar lenis={lenis} />

      <main id="main">
        <Hero />
        <Philosophy />
        <FourExpressions />

        {/* Chapter One */}
        <AtlasSection onOpen={openWatch} />

        {/* Transition into night */}
        <NoirSection onOpen={openWatch} />
        <Interlude
          bg="#060606"
          color="#c7c7c9"
          accent="#5a5a5c"
          lines={["SOME THINGS", "DO NOT NEED", "TO SHOUT."]}
          echo={["They only need", "to be felt."]}
        />

        {/* Into the light */}
        <SolarisSection onOpen={openWatch} />
        <Interlude
          bg="#140f08"
          color="#e9d6a8"
          accent="#b7975a"
          lines={["TIME", "CHANGES", "EVERYTHING."]}
          echo={["Light changes", "how we see it."]}
        />

        {/* The mechanics */}
        <OrbitSection onOpen={openWatch} />
        <Autonomy />

        {/* The hands behind the object */}
        <Craftsmanship />
        <Materials />
        <Details />

        {/* Bring it all together */}
        <CollectionReveal onOpen={openWatch} />
        <Specifications />
        <Journal />
        <FinalReveal onOpen={openWatch} lenis={lenis} />
        <Footer onOpen={openWatch} lenis={lenis} />
      </main>

      <ProductDrawer
        watchId={activeWatch}
        onClose={closeWatch}
        lenis={lenis}
      />
    </>
  );
}
