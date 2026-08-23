import { useState } from "react";
import watches from "../data/watches";
import { useReveal } from "../hooks/useScrollAnimation";

/**
 * Specifications — editorial, not a table. Large typography and thin
 * dividers. The visitor switches watches and the specs cross-fade.
 */

const ROWS = [
  { label: "Case", keys: ["case", "material"] },
  { label: "Dial", keys: ["dial"] },
  { label: "Movement", keys: ["movement", "movementType"] },
  { label: "Power Reserve", keys: ["powerReserve"] },
  { label: "Frequency", keys: ["frequency"] },
  { label: "Jewels", keys: ["jewels"] },
  { label: "Crystal", keys: ["crystal"] },
  { label: "Water Resistance", keys: ["waterResistance"] },
  { label: "Strap", keys: ["strap"] },
];

export default function Specifications() {
  const scope = useReveal(".will-reveal");
  const [id, setId] = useState(watches[0].id);
  const watch = watches.find((w) => w.id === id);

  return (
    <section
      ref={scope}
      className="relative bg-ink-2 py-[16vh] px-6 sm:px-10 lg:px-16"
      aria-labelledby="specs-heading"
    >
      <div className="max-w-[1600px] mx-auto">
        <span className="will-reveal eyebrow block mb-6">Specifications</span>
        <h2
          id="specs-heading"
          className="will-reveal display text-[clamp(2.4rem,6vw,5rem)] text-ivory mb-12"
        >
          Every measure, considered.
        </h2>

        {/* Selector */}
        <div className="will-reveal flex flex-wrap gap-x-8 gap-y-3 mb-16 border-b border-ivory/10 pb-6">
          {watches.map((w) => (
            <button
              key={w.id}
              onClick={() => setId(w.id)}
              className={`label-xs transition-colors ${
                w.id === id
                  ? "text-brass"
                  : "text-ash/60 hover:text-ivory"
              }`}
              data-cursor="hover"
            >
              {w.name}
            </button>
          ))}
        </div>

        {/* Spec rows */}
        <div className="grid gap-0">
          {ROWS.map((row, i) => (
            <div
              key={row.label}
              className="will-reveal grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline py-7 border-t border-ivory/10"
            >
              <div className="sm:col-span-4">
                <span className="label-xs text-ash">{row.label}</span>
              </div>
              <div className="sm:col-span-8">
                {row.keys.map((k, j) => (
                  <p
                    key={k}
                    className={`font-serif leading-tight text-ivory ${
                      j === 0
                        ? "text-[clamp(1.5rem,3vw,2.4rem)]"
                        : "text-lg text-ash"
                    }`}
                  >
                    {watch.specs[k]}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="will-reveal flex items-center justify-between mt-12 pt-8 border-t border-ivory/10">
          <span className="label-xs text-ash">{watch.name}</span>
          <span className="display text-4xl text-brass">{watch.price}</span>
        </div>
      </div>
    </section>
  );
}
