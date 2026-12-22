// A Christmas cracker with a short message on its body. Used for the
// "Christmas discount" tag. `children` is the text on the cracker.
export default function ChristmasCracker({ title, children, className = "" }) {
  return (
    <div className={`relative ${className}`} style={{ width: 208, height: 70 }}>
      <svg
        viewBox="0 0 208 70"
        width="208"
        height="70"
        aria-hidden="true"
        className="absolute inset-0"
      >
        {/* frilled ends */}
        <path d="M0 6 L8 14 L2 22 L10 28 L4 35 L10 42 L2 48 L8 56 L0 64 L28 50 L28 20 Z" fill="#e8b85a" />
        <path d="M208 6 L200 14 L206 22 L198 28 L204 35 L198 42 L206 48 L200 56 L208 64 L180 50 L180 20 Z" fill="#e8b85a" />
        {/* gathered necks */}
        <rect x="28" y="24" width="14" height="22" fill="#b8892c" />
        <rect x="166" y="24" width="14" height="22" fill="#b8892c" />
        {/* body */}
        <rect x="42" y="6" width="124" height="58" rx="10" fill="#c8323c" />
        <rect x="42" y="6" width="124" height="58" rx="10" fill="none" stroke="#9e222c" strokeWidth="1.5" />
        {/* gold bands and white dots */}
        <rect x="50" y="6" width="3" height="58" fill="#e8b85a" />
        <rect x="155" y="6" width="3" height="58" fill="#e8b85a" />
        {[0, 1, 2, 3, 4].map((i) => (
          <circle key={i} cx={66 + i * 19} cy="12" r="1.6" fill="#fff" opacity="0.8" />
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <circle key={i} cx={66 + i * 19} cy="58" r="1.6" fill="#fff" opacity="0.8" />
        ))}
      </svg>
      <div className="absolute inset-y-0 left-[56px] right-[56px] flex flex-col items-center justify-center text-center leading-tight">
        <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#ffe9b0]">
          {title}
        </span>
        <span className="font-heading text-[15px] font-bold text-white">
          {children}
        </span>
      </div>
    </div>
  );
}
