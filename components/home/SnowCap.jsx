// A drift of snow lying along the top edge of a card. The card must be
// `relative overflow-hidden` so the drift follows its rounded corners.
export default function SnowCap({ className = "" }) {
  return (
    <svg
      viewBox="0 0 200 16"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 top-0 h-3 w-full sm:h-4 ${className}`}
      fill="#ffffff"
    >
      <path d="M0 0 H200 V5 C196 5 195 10 190 10 C185 10 184 6 179 6 C174 6 172 13 166 13 C160 13 159 7 153 7 C147 7 146 11 140 11 C134 11 133 5 127 5 C121 5 120 9 114 9 C108 9 107 14 100 14 C93 14 92 8 86 8 C80 8 79 12 73 12 C67 12 66 6 60 6 C54 6 53 10 47 10 C41 10 40 5 34 5 C28 5 27 11 21 11 C15 11 14 7 8 7 C4 7 2 6 0 6 Z" />
    </svg>
  );
}
