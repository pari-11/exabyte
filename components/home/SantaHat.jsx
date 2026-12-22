// A small Santa hat. Position it with `className` / `style`. The middle of its
// white band is at about (30px, 40px) inside the drawing.
export default function SantaHat({ className = "", style }) {
  return (
    <svg
      viewBox="0 0 64 52"
      width="64"
      height="52"
      aria-hidden="true"
      className={className}
      style={style}
    >
      {/* the red cap, curling over to one side */}
      <path
        d="M8 38 C8 18 22 6 40 6 C47 6 52 9 54 14 C47 12 41 15 40 22 C38 30 44 36 52 38 Z"
        fill="#d62839"
      />
      <path
        d="M14 36 C15 24 24 14 36 12"
        stroke="#ef5461"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      {/* white fur band */}
      <rect x="4" y="34" width="52" height="12" rx="6" fill="#ffffff" />
      <rect x="4" y="34" width="52" height="12" rx="6" fill="none" stroke="#e6e6ea" strokeWidth="1" />
      {/* pom-pom */}
      <circle cx="54" cy="13" r="6.5" fill="#ffffff" stroke="#e6e6ea" strokeWidth="1" />
    </svg>
  );
}
