import { useId, useMemo } from "react";

/**
 * MacroScene — procedural "macro photography" tiles.
 *
 * Replaces flat gradient panels in the Craft and Materials sections with
 * detailed, campaign-consistent SVG scenes (movement gears, polishing,
 * regulation, brushed steel/titanium, sapphire facets, leather grain).
 * Self-contained; swap for real photography by dropping an <img> in the
 * consuming component (see src/assets/README.md).
 */

// gear-teeth path helper (shared with the watch renderer's logic)
function teeth(cx, cy, r, count, tooth) {
  let d = "";
  for (let i = 0; i < count; i++) {
    const a0 = (i / count) * Math.PI * 2;
    const a1 = ((i + 0.5) / count) * Math.PI * 2;
    const a2 = ((i + 1) / count) * Math.PI * 2;
    const ro = r + tooth;
    d +=
      `${i === 0 ? "M" : "L"} ${cx + Math.cos(a0) * r} ${cy + Math.sin(a0) * r}` +
      ` L ${cx + Math.cos(a0) * ro} ${cy + Math.sin(a0) * ro}` +
      ` L ${cx + Math.cos(a1) * ro} ${cy + Math.sin(a1) * ro}` +
      ` L ${cx + Math.cos(a2) * r} ${cy + Math.sin(a2) * r}`;
  }
  return d + "Z";
}

function Gear({ cx, cy, r, teeth: n, tooth, fill, stroke, spokes = 5 }) {
  const spokeEls = [];
  for (let i = 0; i < spokes; i++) {
    const a = (i / spokes) * Math.PI * 2;
    spokeEls.push(
      <line
        key={i}
        x1={cx + Math.cos(a) * (r * 0.28)}
        y1={cy + Math.sin(a) * (r * 0.28)}
        x2={cx + Math.cos(a) * (r * 0.82)}
        y2={cy + Math.sin(a) * (r * 0.82)}
        stroke={stroke}
        strokeWidth="6"
        strokeLinecap="round"
        opacity="0.5"
      />
    );
  }
  return (
    <g>
      <path d={teeth(cx, cy, r, n, tooth)} fill={fill} stroke={stroke} strokeWidth="1.5" />
      <circle cx={cx} cy={cy} r={r * 0.82} fill="none" stroke={stroke} strokeWidth="2" opacity="0.6" />
      {spokeEls}
      <circle cx={cx} cy={cy} r={r * 0.22} fill={stroke} opacity="0.4" />
      <circle cx={cx} cy={cy} r="5" fill="#b0463f" opacity="0.9" />
    </g>
  );
}

export default function MacroScene({ variant = "gears", className = "", ...rest }) {
  const raw = useId();
  const uid = raw.replace(/:/g, "");
  const gid = (n) => `${variant}-${n}-${uid}`;

  // deterministic brushed-metal streaks
  const streaks = useMemo(() => {
    const arr = [];
    let seed = variant.length * 97;
    const rnd = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
    for (let i = 0; i < 60; i++) {
      arr.push({ x: rnd() * 600, w: 0.5 + rnd() * 1.6, o: 0.03 + rnd() * 0.12 });
    }
    return arr;
  }, [variant]);

  const common = {
    viewBox: "0 0 600 600",
    className,
    preserveAspectRatio: "xMidYMid slice",
    role: "img",
    "aria-hidden": "true",
    ...rest,
  };

  const Grain = () => (
    <>
      <filter id={gid("grain")}>
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect
        width="600"
        height="600"
        filter={`url(#${gid("grain")})`}
        opacity="0.05"
        style={{ mixBlendMode: "overlay" }}
      />
    </>
  );

  // ---- MOVEMENT / ASSEMBLY ----
  if (variant === "gears") {
    return (
      <svg {...common}>
        <defs>
          <radialGradient id={gid("bg")} cx="0.4" cy="0.35" r="0.9">
            <stop offset="0" stopColor="#20201d" />
            <stop offset="1" stopColor="#070706" />
          </radialGradient>
          <linearGradient id={gid("metal")} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#a9a49a" />
            <stop offset="1" stopColor="#4a463f" />
          </linearGradient>
        </defs>
        <rect width="600" height="600" fill={`url(#${gid("bg")})`} />
        <circle cx="230" cy="250" r="250" fill="#b7a477" opacity="0.06" />
        <Gear cx={250} cy={280} r={140} teeth={40} tooth={16} fill={`url(#${gid("metal")})`} stroke="#2b2822" spokes={6} />
        <Gear cx={430} cy={160} r={80} teeth={26} tooth={12} fill={`url(#${gid("metal")})`} stroke="#2b2822" spokes={5} />
        <Gear cx={470} cy={420} r={100} teeth={30} tooth={13} fill={`url(#${gid("metal")})`} stroke="#2b2822" spokes={5} />
        {/* bridge */}
        <path d="M120 320 Q300 200 480 300" fill="none" stroke="#6f6a60" strokeWidth="14" strokeLinecap="round" opacity="0.6" />
        <Grain />
      </svg>
    );
  }

  // ---- FINISHING / POLISHING ----
  if (variant === "polish") {
    return (
      <svg {...common}>
        <defs>
          <linearGradient id={gid("bg")} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#3a3a3d" />
            <stop offset="0.5" stopColor="#17171a" />
            <stop offset="1" stopColor="#050506" />
          </linearGradient>
          <radialGradient id={gid("buff")} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#e8e6e1" />
            <stop offset="0.6" stopColor="#8c8a84" />
            <stop offset="1" stopColor="#2a2a2c" />
          </radialGradient>
        </defs>
        <rect width="600" height="600" fill={`url(#${gid("bg")})`} />
        {/* circular polishing swirl */}
        {[0, 1, 2, 3, 4].map((i) => (
          <circle
            key={i}
            cx="360"
            cy="300"
            r={60 + i * 42}
            fill="none"
            stroke="#ffffff"
            strokeWidth="1"
            opacity={0.12 - i * 0.02}
          />
        ))}
        {/* buffed metal edge */}
        <path d="M-40 460 L640 300 L640 640 L-40 640 Z" fill={`url(#${gid("buff")})`} opacity="0.9" />
        <path d="M-40 460 L640 300" stroke="#ffffff" strokeWidth="2" opacity="0.4" />
        {/* specular sweep */}
        <path d="M100 120 L520 90 L360 300 Z" fill="#ffffff" opacity="0.06" />
        <Grain />
      </svg>
    );
  }

  // ---- REGULATION / BALANCE WHEEL ----
  if (variant === "balance") {
    const spokes = [];
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      spokes.push(
        <line key={i} x1={300 - Math.cos(a) * 150} y1={300 - Math.sin(a) * 150} x2={300 + Math.cos(a) * 150} y2={300 + Math.sin(a) * 150} stroke="#c9c4bb" strokeWidth="7" opacity="0.7" />
      );
    }
    // hairspring spiral
    let spiral = "M300 300";
    for (let t = 0; t < 40; t++) {
      const a = t * 0.6;
      const r = 6 + t * 2.2;
      spiral += ` L ${300 + Math.cos(a) * r} ${300 + Math.sin(a) * r}`;
    }
    return (
      <svg {...common}>
        <defs>
          <radialGradient id={gid("bg")} cx="0.5" cy="0.45" r="0.8">
            <stop offset="0" stopColor="#1c1b18" />
            <stop offset="1" stopColor="#060605" />
          </radialGradient>
          <linearGradient id={gid("rim")} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#e8e6e1" />
            <stop offset="1" stopColor="#6f6d68" />
          </linearGradient>
        </defs>
        <rect width="600" height="600" fill={`url(#${gid("bg")})`} />
        <circle cx="300" cy="300" r="240" fill="#b7a477" opacity="0.05" />
        <path d={spiral} fill="none" stroke="#b7a477" strokeWidth="1.4" opacity="0.6" />
        {spokes}
        <circle cx="300" cy="300" r="160" fill="none" stroke={`url(#${gid("rim")})`} strokeWidth="16" />
        <circle cx="300" cy="300" r="160" fill="none" stroke="#ffffff" strokeWidth="1" opacity="0.3" />
        {/* screws on the rim */}
        {[0, 60, 120, 180, 240, 300].map((deg) => {
          const a = (deg * Math.PI) / 180;
          return <circle key={deg} cx={300 + Math.cos(a) * 160} cy={300 + Math.sin(a) * 160} r="8" fill="#3a3833" stroke="#d9d5cb" strokeWidth="1.5" />;
        })}
        <circle cx="300" cy="300" r="14" fill="#4a463f" stroke="#d9d5cb" strokeWidth="2" />
        <Grain />
      </svg>
    );
  }

  // ---- MATERIALS ----
  const MATS = {
    steel: { a: "#eceae4", b: "#9a978f", c: "#3a3937", warm: false, streak: "#ffffff" },
    titanium: { a: "#5a5a5e", b: "#2c2c30", c: "#0d0d0f", warm: false, streak: "#aab0b6" },
    sapphire: { a: "#2a5a72", b: "#0e3348", c: "#04121c", warm: false, streak: "#bfe6ff" },
    leather: { a: "#7a4e2c", b: "#3f2814", c: "#160c06", warm: true, streak: "#d8b878" },
  };

  if (MATS[variant]) {
    const m = MATS[variant];

    if (variant === "sapphire") {
      // faceted crystal
      const facets = [
        "0,0 300,0 180,240", "300,0 600,0 420,220", "0,0 180,240 0,320",
        "300,0 420,220 180,240", "600,0 600,300 420,220", "180,240 420,220 300,420",
        "0,320 180,240 300,420 0,600", "420,220 600,300 600,600 300,420",
        "180,240 300,420 0,600", "300,420 600,600 0,600",
      ];
      return (
        <svg {...common}>
          <defs>
            <linearGradient id={gid("bg")} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor={m.a} />
              <stop offset="0.5" stopColor={m.b} />
              <stop offset="1" stopColor={m.c} />
            </linearGradient>
          </defs>
          <rect width="600" height="600" fill={`url(#${gid("bg")})`} />
          {facets.map((pts, i) => (
            <polygon
              key={i}
              points={pts}
              fill="#bfe6ff"
              opacity={0.03 + (i % 4) * 0.035}
              stroke="#bfe6ff"
              strokeOpacity="0.12"
              strokeWidth="1"
            />
          ))}
          {/* light streaks */}
          <path d="M0 120 L600 40" stroke={m.streak} strokeWidth="2" opacity="0.35" />
          <path d="M0 260 L600 200" stroke={m.streak} strokeWidth="1" opacity="0.2" />
          <Grain />
        </svg>
      );
    }

    if (variant === "leather") {
      return (
        <svg {...common}>
          <defs>
            <linearGradient id={gid("bg")} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor={m.a} />
              <stop offset="0.5" stopColor={m.b} />
              <stop offset="1" stopColor={m.c} />
            </linearGradient>
            <filter id={gid("grainL")}>
              <feTurbulence type="fractalNoise" baseFrequency="0.16" numOctaves="4" stitchTiles="stitch" />
              <feColorMatrix type="saturate" values="0" />
            </filter>
          </defs>
          <rect width="600" height="600" fill={`url(#${gid("bg")})`} />
          {/* pebbled grain */}
          <rect width="600" height="600" filter={`url(#${gid("grainL")})`} opacity="0.22" style={{ mixBlendMode: "overlay" }} />
          <rect width="600" height="600" filter={`url(#${gid("grainL")})`} opacity="0.14" style={{ mixBlendMode: "multiply" }} />
          {/* edge + stitching */}
          <line x1="90" y1="0" x2="90" y2="600" stroke="#160c06" strokeWidth="10" opacity="0.5" />
          <line x1="120" y1="0" x2="120" y2="600" stroke={m.streak} strokeWidth="2.5" strokeDasharray="14 12" opacity="0.7" />
          {/* soft top light */}
          <rect width="600" height="600" fill="url(#none)" />
          <path d="M0 0 L600 0 L600 200 Q300 120 0 240 Z" fill="#ffffff" opacity="0.05" />
          <Grain />
        </svg>
      );
    }

    // steel & titanium — brushed metal
    return (
      <svg {...common}>
        <defs>
          <linearGradient id={gid("bg")} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={m.a} />
            <stop offset="0.5" stopColor={m.b} />
            <stop offset="1" stopColor={m.c} />
          </linearGradient>
        </defs>
        <rect width="600" height="600" fill={`url(#${gid("bg")})`} />
        {/* vertical brushed streaks */}
        {streaks.map((s, i) => (
          <rect key={i} x={s.x} y="-20" width={s.w} height="640" fill={m.streak} opacity={s.o} />
        ))}
        {/* diagonal specular band */}
        <path d="M-60 200 L640 -40 L640 120 L-60 360 Z" fill="#ffffff" opacity="0.12" />
        <Grain />
      </svg>
    );
  }

  // fallback
  return (
    <svg {...common}>
      <rect width="600" height="600" fill="#141416" />
    </svg>
  );
}
