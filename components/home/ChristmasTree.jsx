// A Christmas tree: layered pine boughs, a gold bead garland, baubles,
// twinkling lights and a star. Size it with `className`. Plain SVG, no outside
// images.
const baubles = [
  { cx: 31, cy: 34, r: 3, c: "#e63946" },
  { cx: 50, cy: 52, r: 3.2, c: "#4ea8de" },
  { cx: 28, cy: 64, r: 3.4, c: "#ffd166" },
  { cx: 53, cy: 70, r: 3.4, c: "#e63946" },
  { cx: 22, cy: 86, r: 3.6, c: "#4ea8de" },
  { cx: 44, cy: 84, r: 3.6, c: "#ffd166" },
  { cx: 62, cy: 88, r: 3.6, c: "#e63946" },
];

const lights = [
  { cx: 40, cy: 22, c: "#fff3b0", d: "0s" },
  { cx: 46, cy: 36, c: "#ff8f9a", d: "-0.7s" },
  { cx: 37, cy: 50, c: "#9be0ff", d: "-1.2s" },
  { cx: 25, cy: 52, c: "#fff3b0", d: "-0.3s" },
  { cx: 40, cy: 68, c: "#ff8f9a", d: "-1.5s" },
  { cx: 17, cy: 72, c: "#9be0ff", d: "-0.9s" },
  { cx: 64, cy: 74, c: "#fff3b0", d: "-0.5s" },
  { cx: 32, cy: 90, c: "#ff8f9a", d: "-1.1s" },
  { cx: 52, cy: 92, c: "#9be0ff", d: "-1.7s" },
];

export default function ChristmasTree({ className = "", style }) {
  return (
    <svg
      viewBox="0 -4 80 108"
      width="40"
      height="54"
      aria-hidden="true"
      className={className}
      style={style}
    >
      <defs>
        <linearGradient id="tree-green" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0f4a28" />
          <stop offset="0.55" stopColor="#1f7a43" />
          <stop offset="1" stopColor="#35a65e" />
        </linearGradient>
        <linearGradient id="tree-trunk" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5a3418" />
          <stop offset="1" stopColor="#8a5a30" />
        </linearGradient>
      </defs>

      <rect x="34" y="92" width="12" height="12" rx="1.5" fill="url(#tree-trunk)" />

      <path d="M40 46 L55 60 L49 60 L65 76 L57 76 L75 94 L5 94 L23 76 L15 76 L31 60 L25 60 Z" fill="url(#tree-green)" />
      <path d="M40 26 L53 40 L47 40 L61 56 L53 56 L68 72 L12 72 L27 56 L19 56 L33 40 L27 40 Z" fill="url(#tree-green)" />
      <path d="M40 8 L52 22 L46 22 L58 38 L22 38 L34 22 L28 22 Z" fill="url(#tree-green)" />
      <g stroke="#6fd694" strokeWidth="1" strokeLinecap="round" opacity="0.45" fill="none">
        <path d="M40 10 L52 22 L46 22 L58 38" />
        <path d="M40 28 L53 40 L47 40 L61 56 L53 56 L68 72" />
        <path d="M40 48 L55 60 L49 60 L65 76 L57 76 L75 94" />
      </g>

      <g fill="none" stroke="#ffd166" strokeWidth="2.6" strokeLinecap="round" strokeDasharray="0.1 4.2">
        <path d="M28 32 Q40 40 52 32" />
        <path d="M17 58 Q40 70 63 58" />
        <path d="M10 82 Q40 98 70 82" />
      </g>

      {baubles.map((b, i) => (
        <g key={i}>
          <circle cx={b.cx} cy={b.cy} r={b.r} fill={b.c} />
          <circle cx={b.cx - b.r * 0.35} cy={b.cy - b.r * 0.35} r={b.r * 0.28} fill="#ffffff" opacity="0.8" />
        </g>
      ))}

      {lights.map((l, i) => (
        <circle
          key={i}
          className="tree-light"
          cx={l.cx}
          cy={l.cy}
          r="1.9"
          fill={l.c}
          style={{ animationDelay: l.d, color: l.c }}
        />
      ))}

      <path
        d="M40 -2 L42.6 4.2 L49.4 4.8 L44.3 9.2 L45.9 15.8 L40 12.3 L34.1 15.8 L35.7 9.2 L30.6 4.8 L37.4 4.2 Z"
        fill="#ffd166"
        stroke="#f2a31b"
        strokeWidth="0.8"
        strokeLinejoin="round"
        className="tree-light"
        style={{ color: "#ffd166" }}
      />
    </svg>
  );
}
