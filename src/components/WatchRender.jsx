import { useMemo, useId } from "react";

/**
 * WatchRender — a procedurally drawn cinematic wristwatch.
 *
 * One clean SVG per variant (steel / noir / solaris / orbit) built from
 * material gradients so the whole collection reads as one photo campaign.
 * Parts carry stable data-part attributes so GSAP can address them
 * (crown, dial, hands, movement) for annotations & the Orbit teardown.
 *
 * This is intentionally an easy-to-replace asset layer: swap <WatchRender>
 * for an <img> of a real product photo and the site keeps working.
 */

const VARIANTS = {
  steel: {
    caseA: "#f4f2ee",
    caseB: "#b9b6ae",
    caseC: "#6f6d68",
    caseEdge: "#4b4a47",
    bezelA: "#dedbd4",
    bezelB: "#8c8a84",
    dialA: "#181818",
    dialB: "#040404",
    hands: "#eceae4",
    handAccent: "#e6e2d8",
    indices: "#d9d5cb",
    crownA: "#d8d5cd",
    crownB: "#7a7873",
    strapA: "#2a2622",
    strapB: "#0e0c0a",
    stitch: "rgba(180,168,140,0.5)",
    lume: "rgba(150,200,210,0.0)",
  },
  noir: {
    caseA: "#3a3a3c",
    caseB: "#202022",
    caseC: "#101011",
    caseEdge: "#050506",
    bezelA: "#2c2c2e",
    bezelB: "#141416",
    dialA: "#141416",
    dialB: "#050506",
    hands: "#4a4a4d",
    handAccent: "#6a6a6e",
    indices: "#3d3d40",
    crownA: "#2a2a2c",
    crownB: "#0e0e0f",
    strapA: "#161618",
    strapB: "#060607",
    stitch: "rgba(90,90,96,0.4)",
    lume: "rgba(120,130,150,0.0)",
  },
  solaris: {
    caseA: "#f6e2ac",
    caseB: "#d4ac5e",
    caseC: "#8f6c2f",
    caseEdge: "#5c451e",
    bezelA: "#ecce8e",
    bezelB: "#a67f3c",
    dialA: "#e4d2a4",
    dialB: "#bfa26a",
    hands: "#5a4420",
    handAccent: "#3c2c14",
    indices: "#6b4f22",
    crownA: "#e9cf94",
    crownB: "#9a7b3e",
    strapA: "#4a2f1a",
    strapB: "#24140a",
    stitch: "rgba(220,190,130,0.55)",
    lume: "rgba(255,240,200,0.0)",
  },
  orbit: {
    caseA: "#dfe5e8",
    caseB: "#9aa6ac",
    caseC: "#5c686e",
    caseEdge: "#3a4348",
    bezelA: "#c2cbcf",
    bezelB: "#727e84",
    dialA: "#0f1416",
    dialB: "#05080a",
    hands: "#dfe7ea",
    handAccent: "#8fa3ad",
    indices: "#aeb9be",
    crownA: "#c4ccd0",
    crownB: "#5f6d74",
    strapA: "#14181a",
    strapB: "#070a0b",
    stitch: "rgba(140,160,170,0.4)",
    lume: "rgba(150,180,200,0.0)",
  },
};

export default function WatchRender({
  variant = "steel",
  className = "",
  showMovement, // override; defaults true for orbit
  strap = true,
  glassGlare = true,
  ...rest
}) {
  const v = VARIANTS[variant] || VARIANTS.steel;
  const skeleton = variant === "orbit";
  const withMovement = showMovement ?? skeleton;
  const uid = useId().replace(/:/g, "");
  const id = (n) => `${variant}-${n}-${uid}`;

  // Hour indices around the dial
  const indices = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2 - Math.PI / 2;
      const cx = 200;
      const cy = 250;
      const rOuter = 118;
      const rInner = i % 3 === 0 ? 100 : 108;
      arr.push({
        x1: cx + Math.cos(angle) * rInner,
        y1: cy + Math.sin(angle) * rInner,
        x2: cx + Math.cos(angle) * rOuter,
        y2: cy + Math.sin(angle) * rOuter,
        major: i % 3 === 0,
      });
    }
    return arr;
  }, []);

  // Skeleton gears for ORBIT
  const gears = useMemo(() => {
    if (!withMovement) return [];
    const teeth = (cx, cy, r, count, tooth) => {
      let d = "";
      for (let i = 0; i < count; i++) {
        const a0 = (i / count) * Math.PI * 2;
        const a1 = ((i + 0.5) / count) * Math.PI * 2;
        const a2 = ((i + 1) / count) * Math.PI * 2;
        const ro = r + tooth;
        d += `${i === 0 ? "M" : "L"} ${cx + Math.cos(a0) * r} ${
          cy + Math.sin(a0) * r
        } L ${cx + Math.cos(a0) * ro} ${cy + Math.sin(a0) * ro} L ${
          cx + Math.cos(a1) * ro
        } ${cy + Math.sin(a1) * ro} L ${cx + Math.cos(a2) * r} ${
          cy + Math.sin(a2) * r
        }`;
      }
      return d + "Z";
    };
    return [
      { d: teeth(200, 250, 46, 32, 6), o: 0.9 },
      { d: teeth(150, 210, 30, 24, 5), o: 0.75 },
      { d: teeth(258, 292, 26, 22, 5), o: 0.75 },
      { d: teeth(252, 196, 20, 18, 4), o: 0.6 },
    ];
  }, [withMovement]);

  return (
    <svg
      viewBox="0 0 400 560"
      className={className}
      role="img"
      aria-label={`AURELIS ${variant} timepiece`}
      preserveAspectRatio="xMidYMid meet"
      {...rest}
    >
      <defs>
        {/* Case metal — radial for volume */}
        <linearGradient id={id("case")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={v.caseA} />
          <stop offset="0.45" stopColor={v.caseB} />
          <stop offset="1" stopColor={v.caseC} />
        </linearGradient>
        <linearGradient id={id("case2")} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={v.caseA} stopOpacity="0.9" />
          <stop offset="1" stopColor={v.caseEdge} />
        </linearGradient>
        <radialGradient id={id("bezel")} cx="0.4" cy="0.32" r="0.85">
          <stop offset="0" stopColor={v.bezelA} />
          <stop offset="0.7" stopColor={v.bezelB} />
          <stop offset="1" stopColor={v.caseEdge} />
        </radialGradient>
        <radialGradient id={id("dial")} cx="0.42" cy="0.35" r="0.9">
          <stop offset="0" stopColor={v.dialA} />
          <stop offset="1" stopColor={v.dialB} />
        </radialGradient>
        <linearGradient id={id("crown")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={v.crownB} />
          <stop offset="0.5" stopColor={v.crownA} />
          <stop offset="1" stopColor={v.crownB} />
        </linearGradient>
        <linearGradient id={id("strap")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={v.strapA} />
          <stop offset="1" stopColor={v.strapB} />
        </linearGradient>
        {/* Glass glare sweep */}
        <linearGradient id={id("glare")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.28" />
          <stop offset="0.4" stopColor="#ffffff" stopOpacity="0.04" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={id("shadow")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#000" stopOpacity="0.6" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id("bridge")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={v.caseB} />
          <stop offset="1" stopColor={v.caseEdge} />
        </linearGradient>
        {/* soft inner shadow around the dial rim for depth */}
        <radialGradient id={id("dialShadow")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0.72" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.55" />
        </radialGradient>
      </defs>

      {/* Contact shadow */}
      <ellipse
        cx="200"
        cy="510"
        rx="150"
        ry="28"
        fill={`url(#${id("shadow")})`}
      />

      {/* ===== STRAP ===== */}
      {strap && (
        <g data-part="strap">
          {/* top strap */}
          <path
            d="M150 165 C150 90 158 40 165 6 L235 6 C242 40 250 90 250 165 Z"
            fill={`url(#${id("strap")})`}
          />
          {/* bottom strap */}
          <path
            d="M150 335 C150 410 158 470 165 540 L235 540 C242 470 250 410 250 335 Z"
            fill={`url(#${id("strap")})`}
          />
          {/* stitching */}
          <path
            d="M165 150 C166 100 172 55 178 18"
            fill="none"
            stroke={v.stitch}
            strokeWidth="1.4"
            strokeDasharray="5 6"
            strokeLinecap="round"
          />
          <path
            d="M235 150 C234 100 228 55 222 18"
            fill="none"
            stroke={v.stitch}
            strokeWidth="1.4"
            strokeDasharray="5 6"
            strokeLinecap="round"
          />
          <path
            d="M165 350 C166 405 172 470 178 528"
            fill="none"
            stroke={v.stitch}
            strokeWidth="1.4"
            strokeDasharray="5 6"
            strokeLinecap="round"
          />
          <path
            d="M235 350 C234 405 228 470 222 528"
            fill="none"
            stroke={v.stitch}
            strokeWidth="1.4"
            strokeDasharray="5 6"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* ===== CROWN ===== */}
      <g data-part="crown">
        <rect
          x="318"
          y="238"
          width="26"
          height="24"
          rx="3"
          fill={`url(#${id("crown")})`}
          stroke={v.caseEdge}
          strokeWidth="0.5"
        />
        {[0, 1, 2, 3, 4].map((i) => (
          <line
            key={i}
            x1={321 + i * 5}
            y1="240"
            x2={321 + i * 5}
            y2="260"
            stroke={v.caseEdge}
            strokeWidth="0.8"
            opacity="0.5"
          />
        ))}
      </g>

      {/* ===== CASE ===== */}
      <g data-part="case">
        {/* outer case body */}
        <circle
          cx="200"
          cy="250"
          r="150"
          fill={`url(#${id("case2")})`}
        />
        <circle
          cx="200"
          cy="250"
          r="150"
          fill="none"
          stroke={v.caseEdge}
          strokeWidth="1"
          opacity="0.6"
        />
        {/* brushed lug transitions */}
        <circle
          cx="200"
          cy="250"
          r="138"
          fill={`url(#${id("case")})`}
        />
        {/* bezel */}
        <circle cx="200" cy="250" r="128" fill={`url(#${id("bezel")})`} />
        <circle
          cx="200"
          cy="250"
          r="128"
          fill="none"
          stroke={v.caseEdge}
          strokeWidth="0.6"
          opacity="0.5"
        />
        {/* specular highlight arc on the polished bezel */}
        <path
          d="M128 205 A128 128 0 0 1 262 132"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.35"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </g>

      {/* ===== DIAL ===== */}
      <g data-part="dial">
        <circle cx="200" cy="250" r="118" fill={`url(#${id("dial")})`} />

        {/* skeleton movement (ORBIT) */}
        {withMovement && (
          <g data-part="movement">
            {/* base plate darkening */}
            <circle cx="200" cy="250" r="112" fill="#04070a" opacity="0.6" />
            {gears.map((g, i) => (
              <g key={i} data-gear={i} opacity={g.o}>
                <path
                  d={g.d}
                  fill="none"
                  stroke={v.caseB}
                  strokeWidth="2.4"
                />
                <path d={g.d} fill={v.caseEdge} opacity="0.25" />
              </g>
            ))}
            {/* bridges */}
            <path
              d="M120 250 Q200 180 280 250"
              fill="none"
              stroke={`url(#${id("bridge")})`}
              strokeWidth="10"
              strokeLinecap="round"
              opacity="0.85"
            />
            <path
              d="M150 315 L250 315"
              fill="none"
              stroke={`url(#${id("bridge")})`}
              strokeWidth="8"
              strokeLinecap="round"
              opacity="0.7"
            />
            {/* jewels */}
            {[
              [150, 210],
              [258, 292],
              [252, 196],
              [200, 250],
            ].map(([jx, jy], i) => (
              <circle
                key={i}
                cx={jx}
                cy={jy}
                r="4"
                fill="#b0463f"
                opacity="0.85"
              />
            ))}
          </g>
        )}

        {/* indices */}
        {!skeleton &&
          indices.map((ix, i) => (
            <line
              key={i}
              x1={ix.x1}
              y1={ix.y1}
              x2={ix.x2}
              y2={ix.y2}
              stroke={v.indices}
              strokeWidth={ix.major ? 4 : 2}
              strokeLinecap="round"
            />
          ))}
        {skeleton &&
          indices
            .filter((_, i) => i % 3 === 0)
            .map((ix, i) => (
              <line
                key={i}
                x1={ix.x1}
                y1={ix.y1}
                x2={ix.x2}
                y2={ix.y2}
                stroke={v.indices}
                strokeWidth="3"
                strokeLinecap="round"
              />
            ))}

        {/* brand text on dial */}
        <text
          x="200"
          y="200"
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
          fontSize="11"
          letterSpacing="4"
          fill={v.indices}
          opacity="0.85"
        >
          AURELIS
        </text>
        <text
          x="200"
          y="312"
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
          fontSize="6.5"
          letterSpacing="2.5"
          fill={v.indices}
          opacity="0.6"
        >
          AUTOMATIC
        </text>

        {/* inner-rim shadow frames the dial with depth */}
        <circle
          cx="200"
          cy="250"
          r="118"
          fill={`url(#${id("dialShadow")})`}
          pointerEvents="none"
        />
      </g>

      {/* ===== HANDS ===== */}
      <g data-part="hands">
        {/* hour hand — ~10:10 classic */}
        <g transform="rotate(-58 200 250)">
          <rect
            x="196"
            y="180"
            width="8"
            height="76"
            rx="3"
            fill={v.hands}
          />
        </g>
        {/* minute hand */}
        <g transform="rotate(60 200 250)">
          <rect
            x="197.5"
            y="150"
            width="5"
            height="106"
            rx="2.5"
            fill={v.hands}
          />
        </g>
        {/* seconds hand */}
        <g transform="rotate(150 200 250)">
          <rect
            x="199"
            y="145"
            width="2"
            height="120"
            rx="1"
            fill={v.handAccent}
          />
          <circle cx="200" cy="250" r="7" fill={v.handAccent} />
        </g>
        {/* center cap */}
        <circle cx="200" cy="250" r="5" fill={v.caseB} />
        <circle cx="200" cy="250" r="2" fill={v.caseEdge} />
      </g>

      {/* ===== GLASS GLARE ===== */}
      {glassGlare && (
        <g data-part="glass" pointerEvents="none">
          <path
            d="M110 175 A118 118 0 0 1 300 200 L250 250 A80 80 0 0 0 150 220 Z"
            fill={`url(#${id("glare")})`}
            opacity="0.7"
          />
          <circle
            cx="200"
            cy="250"
            r="118"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.06"
            strokeWidth="1"
          />
        </g>
      )}
    </svg>
  );
}
