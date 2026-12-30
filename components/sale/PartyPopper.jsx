// A party popper bursting with confetti, drawn for the sale messages.
export default function PartyPopper({ className = "" }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={`inline-block shrink-0 ${className}`}>
      {/* cone with stripes */}
      <path d="M4 44 L15 17 L31 33 Z" fill="#ffc55c" />
      <path d="M9 32 L19 40 L25 37 L12 24 Z" fill="#fff" opacity="0.85" />
      <ellipse cx="23" cy="25" rx="11.5" ry="4" transform="rotate(45 23 25)" fill="#e8a32e" />
      {/* streamers */}
      <g fill="none" strokeWidth="2.5" strokeLinecap="round">
        <path d="M23 22 C20 15 27 13 23 5" stroke="#6fd3ff" />
        <path d="M27 25 C31 17 37 24 43 14" stroke="#ff8fb1" />
        <path d="M28 30 C35 28 37 35 45 32" stroke="#7ee08a" />
      </g>
      {/* confetti */}
      <circle cx="34" cy="7" r="2.5" fill="#ffe08a" />
      <circle cx="13" cy="8" r="2" fill="#ff8fb1" />
      <circle cx="44" cy="24" r="2" fill="#6fd3ff" />
      <rect x="35" y="39" width="4" height="4" transform="rotate(25 37 41)" fill="#ffe08a" />
      <rect x="30" y="14" width="4" height="4" transform="rotate(40 32 16)" fill="#fff" />
    </svg>
  );
}
