import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { gsap } from "gsap";
import watches from "../data/watches";

const NAV_LINKS = [
  { label: "Collection", href: "#collection" },
  { label: "Craft", href: "#craft" },
  { label: "Journal", href: "#journal" },
];

export default function Navbar({ lenis }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock scroll + animate mobile menu
  useEffect(() => {
    if (!lenis) return;
    if (open) lenis.stop();
    else lenis.start();

    if (open && menuRef.current) {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".m-link",
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.05,
            delay: 0.1,
          }
        );
      }, menuRef);
      return () => ctx.revert();
    }
  }, [open, lenis]);

  const go = (e, href) => {
    e.preventDefault();
    setOpen(false);
    const el = document.querySelector(href);
    if (el && lenis) lenis.scrollTo(el, { offset: 0, duration: 1.6 });
    else if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const mobileLinks = [
    { label: "Collection", href: "#collection" },
    ...watches.map((w) => ({ label: w.name, href: `#${w.id}` })),
    { label: "Craft", href: "#craft" },
    { label: "Journal", href: "#journal" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-[70] transition-all duration-700 ${
          scrolled
            ? "bg-ink/70 backdrop-blur-md border-b border-ivory/10"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <nav className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 h-16 sm:h-20 flex items-center justify-between">
          <a
            href="#top"
            onClick={(e) => go(e, "#top")}
            className="display text-xl sm:text-2xl tracking-[0.28em] text-ivory"
            data-cursor="hover"
          >
            AURELIS
          </a>

          <ul className="hidden md:flex items-center gap-10">
            {NAV_LINKS.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  onClick={(e) => go(e, l.href)}
                  className="link-underline label-xs text-ivory/80 hover:text-ivory transition-colors"
                  data-cursor="hover"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <a
              href="#collection"
              onClick={(e) => go(e, "#collection")}
              className="hidden md:inline-block link-underline label-xs text-brass"
              data-cursor="hover"
            >
              Explore
            </a>
            <button
              className="md:hidden text-ivory p-2 -mr-2"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={22} strokeWidth={1.2} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile full-screen menu */}
      {open && (
        <div
          ref={menuRef}
          className="fixed inset-0 z-[75] bg-ink flex flex-col"
          role="dialog"
          aria-modal="true"
        >
          <div className="h-16 sm:h-20 px-5 sm:px-8 flex items-center justify-between border-b border-ivory/10">
            <span className="display text-xl tracking-[0.28em] text-ivory">
              AURELIS
            </span>
            <button
              onClick={() => setOpen(false)}
              className="text-ivory p-2 -mr-2"
              aria-label="Close menu"
            >
              <X size={24} strokeWidth={1.2} />
            </button>
          </div>
          <ul
            data-lenis-prevent
            className="flex-1 flex flex-col justify-center px-6 gap-1 overflow-y-auto overscroll-contain py-8"
          >
            {mobileLinks.map((l) => (
              <li key={l.label} className="overflow-hidden">
                <a
                  href={l.href}
                  onClick={(e) => go(e, l.href)}
                  className="m-link display text-[2.6rem] leading-[1.15] text-ivory/90 hover:text-brass transition-colors block"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="px-6 pb-10 label-xs text-ash">
            TIME, REFINED. — © 2026 AURELIS
          </div>
        </div>
      )}
    </>
  );
}
