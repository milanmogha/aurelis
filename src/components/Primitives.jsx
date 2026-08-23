/**
 * Small shared building blocks used across chapters.
 */

export function Eyebrow({ children, className = "", ...rest }) {
  return (
    <span className={`eyebrow ${className}`} {...rest}>
      {children}
    </span>
  );
}

/** A large serif chapter/statement title, split across lines. */
export function ChapterTitle({ lines, className = "", size = "text-statement" }) {
  return (
    <h2 className={`display ${size} ${className}`}>
      {lines.map((l, i) => (
        <span key={i} className="block">
          {l}
        </span>
      ))}
    </h2>
  );
}

/** Thin technical annotation label (e.g. "42 MM"). */
export function WatchLabel({ children, className = "" }) {
  return (
    <span
      className={`label-xs text-ash flex items-center gap-3 ${className}`}
    >
      <span className="inline-block w-6 h-px bg-brass/60" />
      {children}
    </span>
  );
}

/** Vertical thin index marker used for section numbering. */
export function SectionIndex({ children }) {
  return (
    <span className="font-sans text-[0.6rem] tracking-[0.4em] text-ash/70 uppercase">
      {children}
    </span>
  );
}
