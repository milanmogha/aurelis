import { useReveal } from "../hooks/useScrollAnimation";

/**
 * Interlude — a quiet, luxurious statement between chapters. Used for the
 * Noir and Solaris emotional breaths. Fully theme-able so the color
 * temperature carries the transition between watches.
 */
export default function Interlude({
  lines = [],
  echo = [],
  align = "center",
  bg = "#080808",
  color = "#f1eee7",
  accent = "#9a968c",
}) {
  const scope = useReveal(".will-reveal");
  const alignCls =
    align === "left"
      ? "items-start text-left"
      : align === "right"
      ? "items-end text-right"
      : "items-center text-center";

  return (
    <section
      ref={scope}
      className="relative py-[26vh] px-6"
      style={{ backgroundColor: bg }}
    >
      <div className={`mx-auto max-w-4xl flex flex-col ${alignCls}`}>
        <h2 className="display text-statement" style={{ color }}>
          {lines.map((l, i) => (
            <span key={i} className="will-reveal block">
              {l}
            </span>
          ))}
        </h2>
        {echo.length > 0 && (
          <p
            className="display text-[clamp(1.6rem,4vw,3rem)] italic font-light mt-8"
            style={{ color: accent }}
          >
            {echo.map((l, i) => (
              <span key={i} className="will-reveal block">
                {l}
              </span>
            ))}
          </p>
        )}
      </div>
    </section>
  );
}
