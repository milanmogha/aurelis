import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { X, Check, Plus } from "lucide-react";
import { gsap } from "gsap";
import { watchById } from "../data/watches";
import WatchRender from "./WatchRender";

/**
 * ProductDrawer — a large right-side drawer product experience.
 * Elegant (not a bright shopping button) "Add to Collection" with a
 * subtle confirmation state. Traps focus, closes on Escape, and locks
 * page scroll via Lenis while open.
 */

const SPEC_ROWS = [
  ["Case", "case"],
  ["Material", "material"],
  ["Movement", "movement"],
  ["Power Reserve", "powerReserve"],
  ["Frequency", "frequency"],
  ["Water Resistance", "waterResistance"],
  ["Strap", "strap"],
];

export default function ProductDrawer({ watchId, onClose, lenis }) {
  const open = Boolean(watchId);
  const panel = useRef(null);
  const overlay = useRef(null);
  const closeBtn = useRef(null);
  const [added, setAdded] = useState(false);

  const watch = watchId ? watchById(watchId) : null;

  // Reset added state whenever a new watch opens
  useEffect(() => setAdded(false), [watchId]);

  // Lock scroll + focus management
  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    const prevActive = document.activeElement;
    const timer = setTimeout(() => closeBtn.current?.focus(), 350);

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        const focusables = panel.current?.querySelectorAll(
          'button, a, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables?.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      window.removeEventListener("keydown", onKey);
      clearTimeout(timer);
      prevActive?.focus?.();
    };
  }, [open, onClose, lenis]);

  // Entrance animation
  useLayoutEffect(() => {
    if (!open) return;
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      gsap.set(overlay.current, { autoAlpha: 0 });
      gsap.set(panel.current, { xPercent: reduced ? 0 : 100 });
      gsap
        .timeline()
        .to(overlay.current, { autoAlpha: 1, duration: 0.4 })
        .to(
          panel.current,
          {
            xPercent: 0,
            duration: reduced ? 0.3 : 0.9,
            ease: "expo.out",
          },
          "-=0.2"
        )
        .from(
          ".pd-stagger",
          {
            opacity: 0,
            y: 30,
            duration: 0.8,
            stagger: 0.07,
            ease: "power3.out",
          },
          "-=0.5"
        );
    });
    return () => ctx.revert();
  }, [open, watchId]);

  const handleClose = () => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    gsap
      .timeline({ onComplete: onClose })
      .to(panel.current, {
        xPercent: reduced ? 0 : 100,
        duration: 0.6,
        ease: "expo.in",
      })
      .to(overlay.current, { autoAlpha: 0, duration: 0.3 }, "-=0.2");
  };

  if (!open || !watch) return null;
  const t = watch.theme;

  return (
    <div className="fixed inset-0 z-[85]" role="dialog" aria-modal="true" aria-labelledby="pd-title">
      {/* overlay */}
      <div
        ref={overlay}
        onClick={handleClose}
        className="absolute inset-0 bg-ink/80 backdrop-blur-sm"
      />

      {/* panel — data-lenis-prevent so Lenis doesn't swallow wheel/touch here
          (while the page scroll is stopped) and the drawer scrolls natively */}
      <div
        ref={panel}
        data-lenis-prevent
        className="absolute top-0 right-0 h-full w-full sm:w-[560px] lg:w-[640px] overflow-y-auto overscroll-contain"
        style={{ backgroundColor: t.bgSoft, WebkitOverflowScrolling: "touch" }}
      >
        {/* header */}
        <div
          className="sticky top-0 z-10 flex items-center justify-between px-6 sm:px-10 py-5 backdrop-blur-md"
          style={{ backgroundColor: `${t.bgSoft}cc` }}
        >
          <span className="label-xs" style={{ color: t.accent }}>
            {watch.index} — {watch.collection}
          </span>
          <button
            ref={closeBtn}
            onClick={handleClose}
            aria-label="Close"
            className="text-ivory/70 hover:text-ivory p-2 -mr-2"
            data-cursor="hover"
          >
            <X size={22} strokeWidth={1.2} />
          </button>
        </div>

        {/* watch visual */}
        <div className="pd-stagger relative flex items-center justify-center py-6 px-10 h-[42vh] min-h-[300px]">
          <div
            className="absolute w-[60%] aspect-square rounded-full blur-3xl"
            style={{ background: t.glow }}
          />
          <div className="relative w-[min(70vw,320px)] aspect-[400/560] drop-shadow-[0_30px_60px_rgba(0,0,0,0.6)]">
            <WatchRender variant={watch.variant} className="w-full h-full" />
          </div>
        </div>

        {/* body */}
        <div className="px-6 sm:px-10 pb-16">
          <h2
            id="pd-title"
            className="pd-stagger display text-[clamp(2.6rem,8vw,4.5rem)]"
            style={{ color: t.metal }}
          >
            {watch.name}
          </h2>
          <p
            className="pd-stagger display text-2xl italic mt-1"
            style={{ color: t.accent }}
          >
            {watch.tagline}
          </p>

          <div className="pd-stagger flex items-center gap-6 mt-6">
            <span className="display text-4xl" style={{ color: t.metal }}>
              {watch.price}
            </span>
          </div>

          <p className="pd-stagger font-sans font-light text-sm leading-relaxed mt-8 text-ash">
            {watch.description}
          </p>

          {/* specs */}
          <div className="pd-stagger mt-10">
            {SPEC_ROWS.map(([label, key]) => (
              <div
                key={key}
                className="flex items-baseline justify-between gap-6 py-4 border-t border-ivory/10"
              >
                <span className="label-xs text-ash">{label}</span>
                <span
                  className="font-serif text-lg text-right"
                  style={{ color: t.metal }}
                >
                  {watch.specs[key]}
                </span>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="pd-stagger mt-10">
            <button
              onClick={() => setAdded(true)}
              disabled={added}
              className="btn-ghost w-full justify-center"
              data-cursor="cta"
              data-cursor-label={added ? "Added" : "Add"}
            >
              {added ? (
                <>
                  <Check size={15} strokeWidth={1.5} />
                  <span>Added to Your Collection</span>
                </>
              ) : (
                <>
                  <Plus size={15} strokeWidth={1.5} />
                  <span>Add to Collection</span>
                </>
              )}
            </button>
            <p className="label-xs text-ash/60 mt-5 text-center">
              A portfolio experience — no payment required.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
