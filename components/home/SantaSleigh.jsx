// A white silhouette of Santa's sleigh pulled by two reindeer. Place it so it
// rests on the top edge of a card. Drawn as plain SVG, no outside images.
function Reindeer({ x = 0, y = 0 }) {
  return (
    <g transform={`translate(${x} ${y})`} fill="#ffffff" stroke="#ffffff" strokeLinecap="round" strokeLinejoin="round">
      {/* body, neck and head */}
      <ellipse cx="44" cy="40" rx="24" ry="11" stroke="none" />
      <path d="M24 38 L13 20 L21 16 L36 34 Z" stroke="none" />
      <ellipse cx="13" cy="17" rx="9" ry="5.5" transform="rotate(-20 13 17)" stroke="none" />
      <circle cx="5" cy="19" r="2.2" fill="#ff5a64" stroke="none" />
      {/* antlers */}
      <g fill="none" strokeWidth="2.4">
        <path d="M14 12 L10 1 M10 5 L4 3 M17 11 L23 2 M20 6 L26 5" />
      </g>
      {/* legs, leaping */}
      <g fill="none" strokeWidth="3.4">
        <path d="M27 48 L11 57 L9 55" />
        <path d="M32 49 L22 63" />
        <path d="M60 48 L78 54 L80 52" />
        <path d="M55 49 L68 62" />
        <path d="M66 36 L74 31" />
      </g>
    </g>
  );
}

export default function SantaSleigh({ className = "", style }) {
  return (
    <svg
      viewBox="0 0 320 84"
      width="190"
      height="50"
      aria-hidden="true"
      className={className}
      style={style}
    >
      <Reindeer x={0} y={6} />
      <Reindeer x={86} y={0} />
      {/* reins */}
      <g fill="none" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round">
        <path d="M92 44 Q104 52 112 46" />
        <path d="M176 40 Q192 50 206 52" />
      </g>
      {/* sleigh */}
      <g fill="#ffffff" stroke="#ffffff" strokeLinecap="round" strokeLinejoin="round">
        <path d="M204 66 L209 44 H292 C290 54 285 62 280 66 Z" stroke="none" />
        <path d="M292 44 C301 40 304 47 299 51" fill="none" strokeWidth="3" />
        <path d="M198 72 H296 C308 72 311 62 302 60" fill="none" strokeWidth="3.4" />
        <path d="M214 66 V72 M262 66 V72" fill="none" strokeWidth="3" />
        {/* sack of gifts */}
        <circle cx="226" cy="38" r="12" stroke="none" />
        <path d="M222 28 L226 24 L230 28" fill="none" strokeWidth="2.4" />
        {/* Santa */}
        <circle cx="258" cy="31" r="7" stroke="none" />
        <path d="M250 28 Q256 12 270 20 L265 29 Z" stroke="none" />
        <circle cx="271" cy="19" r="3.6" stroke="none" />
        <path d="M247 46 Q256 30 270 46 Z" stroke="none" />
      </g>
    </svg>
  );
}
