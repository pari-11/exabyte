// A gold star hanging from a string, swinging gently. The string starts at the
// top of this element, so place it where the string should be tied.
export default function HangingStar({ className = "", style, length = 90 }) {
  const starTop = length;
  return (
    <svg
      viewBox={`0 0 44 ${length + 44}`}
      width="44"
      height={length + 44}
      aria-hidden="true"
      className={`hanging-star ${className}`}
      style={style}
    >
      <line x1="22" y1="0" x2="22" y2={starTop + 3} stroke="#e8b85a" strokeWidth="1.6" />
      <circle cx="22" cy="1.5" r="2.5" fill="#e8b85a" />
      <g transform={`translate(22 ${starTop + 22})`}>
        <circle r="20" fill="#ffd77a" opacity="0.22" />
        <path
          d="M0 -18 L5.3 -6.8 L17.1 -5.6 L8.3 2.6 L10.6 14.6 L0 8.6 L-10.6 14.6 L-8.3 2.6 L-17.1 -5.6 L-5.3 -6.8 Z"
          fill="#f6c453"
          stroke="#e09a1f"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path d="M0 -18 L5.3 -6.8 L0 0 Z M17.1 -5.6 L8.3 2.6 L0 0 Z M0 8.6 L-10.6 14.6 L-8.3 2.6 L0 0 Z" fill="#ffe29a" opacity="0.7" />
      </g>
    </svg>
  );
}
