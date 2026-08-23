import { Instagram } from "lucide-react";
import watches from "../data/watches";

/**
 * Footer — minimal luxury close.
 */
export default function Footer({ onOpen, lenis }) {
  const go = (href) => {
    const el = document.querySelector(href);
    if (el && lenis) lenis.scrollTo(el, { duration: 1.6 });
    else el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative bg-ink border-t border-ivory/10 px-6 sm:px-10 lg:px-16 pt-[12vh] pb-10">
      <div className="max-w-[1600px] mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Wordmark */}
          <div className="lg:col-span-6">
            <h2 className="display text-[clamp(3.5rem,10vw,8rem)] text-ivory leading-none">
              AURELIS
            </h2>
            <p className="eyebrow text-brass mt-6">Time, Refined.</p>
          </div>

          {/* Collection links */}
          <nav className="lg:col-span-3" aria-label="Collection">
            <span className="label-xs text-ash block mb-6">Collection</span>
            <ul className="space-y-3">
              {watches.map((w) => (
                <li key={w.id}>
                  <button
                    onClick={() => onOpen(w.id)}
                    className="link-underline font-sans font-light text-sm text-ivory/80 hover:text-ivory"
                    data-cursor="hover"
                  >
                    {w.name}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Explore + social */}
          <nav className="lg:col-span-3" aria-label="More">
            <span className="label-xs text-ash block mb-6">Explore</span>
            <ul className="space-y-3">
              {[
                { label: "Craft", href: "#craft" },
                { label: "Journal", href: "#journal" },
                { label: "Contact", href: "#journal" },
              ].map((l) => (
                <li key={l.label}>
                  <button
                    onClick={() => go(l.href)}
                    className="link-underline font-sans font-light text-sm text-ivory/80 hover:text-ivory"
                    data-cursor="hover"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
            <a
              href="#journal"
              onClick={(e) => {
                e.preventDefault();
                go("#journal");
              }}
              className="inline-flex items-center gap-2 mt-8 label-xs text-ivory/80 hover:text-brass transition-colors"
              data-cursor="hover"
            >
              <Instagram size={15} strokeWidth={1.3} />
              Instagram
            </a>
          </nav>
        </div>

        <div className="hairline mt-20 mb-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="label-xs text-ash">© 2026 AURELIS</span>
          <span className="label-xs text-ash/70">
            Crafted for those who notice.
          </span>
        </div>
      </div>
    </footer>
  );
}
