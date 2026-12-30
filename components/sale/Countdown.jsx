"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/site";

// Time left until the sale ends (`site.saleEnds`). It shows nothing until the
// page is running in the browser, and nothing once the time is up.
function useTimeLeft() {
  const [left, setLeft] = useState(null);

  useEffect(() => {
    const tick = () => setLeft(Math.max(0, new Date(site.saleEnds) - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  if (!left) return null;
  const seconds = Math.floor(left / 1000);
  return [
    ["Days", Math.floor(seconds / 86400)],
    ["Hours", Math.floor(seconds / 3600) % 24],
    ["Mins", Math.floor(seconds / 60) % 60],
    ["Secs", seconds % 60],
  ];
}

const two = (n) => String(n).padStart(2, "0");

// `compact` is one line of text; otherwise four boxes.
export default function Countdown({ compact = false, className = "" }) {
  const parts = useTimeLeft();
  if (!site.discountActive || !parts) return null;

  if (compact) {
    return (
      <span className={`whitespace-nowrap font-bold tabular-nums ${className}`}>
        Ends in {parts[0][1]}d {two(parts[1][1])}h {two(parts[2][1])}m {two(parts[3][1])}s
      </span>
    );
  }

  return (
    <div role="timer" aria-label="Time left in the year-end sale" className={className}>
      <p className="text-xs font-bold uppercase tracking-widest">Offer ends in</p>
      <div className="mt-2 flex justify-center gap-2">
        {parts.map(([label, value]) => (
          <div
            key={label}
            className="w-16 rounded-xl bg-[#14224d] py-2 text-center text-white shadow-md"
          >
            <span className="block font-heading text-2xl font-bold tabular-nums text-[#ffe08a]">
              {two(value)}
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-wide">
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
