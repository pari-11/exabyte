// Snow piled up along the bottom edge of a section, rising in soft mounds.
// The section needs `relative`; add `overflow-hidden` if it must not spill.
export default function SnowDrift({ className = "" }) {
  return (
    <svg
      viewBox="0 0 400 40"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 bottom-0 h-8 w-full sm:h-10 ${className}`}
      fill="#ffffff"
    >
      <path d="M0 40 V24 C20 24 28 10 55 10 C80 10 85 22 110 22 C135 22 140 6 170 6 C200 6 205 20 232 20 C258 20 266 8 292 8 C320 8 326 22 350 22 C372 22 380 14 400 14 V40 Z" />
      <path
        d="M0 40 V32 C30 32 40 24 70 24 C100 24 110 34 140 34 C175 34 185 26 215 26 C250 26 260 35 295 35 C330 35 345 27 370 27 C385 27 395 31 400 31 V40 Z"
        fill="#e8eef8"
      />
    </svg>
  );
}
