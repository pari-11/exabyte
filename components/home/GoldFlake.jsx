// A gold six-armed snowflake used as a corner ornament in the Christmas sections.
// One branched arm is drawn once and rotated six times.
const arm = (
  <>
    <path d="M0 0 V-21" />
    <path d="M0 -15 L-5.5 -20.5 M0 -15 L5.5 -20.5" />
    <path d="M0 -9 L-4 -13 M0 -9 L4 -13" />
    <path d="M-2.2 -21 L0 -23.5 L2.2 -21" />
  </>
);

export default function GoldFlake({ className = "" }) {
  return (
    <svg
      viewBox="-26 -26 52 52"
      width="44"
      height="44"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="#e8b85a"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <g key={deg} transform={`rotate(${deg})`}>
          {arm}
        </g>
      ))}
      <circle r="2" fill="#e8b85a" stroke="none" />
    </svg>
  );
}
