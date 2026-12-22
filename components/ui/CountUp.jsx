"use client";

import { useEffect, useRef, useState } from "react";

const DURATION_MS = 1600;

// Shows a figure like "800+" and counts up to it from 0 when it scrolls into
// view (on the homepage that is right when the page loads). The full value is
// in the server-rendered HTML, so it still reads correctly without JavaScript,
// and visitors who prefer reduced motion simply see the final number.
export default function CountUp({ value }) {
  const match = String(value).match(/^(\D*)(\d+)(.*)$/);
  const prefix = match?.[1] ?? "";
  const target = match ? Number(match[2]) : 0;
  const suffix = match?.[3] ?? "";

  const ref = useRef(null);
  const [shown, setShown] = useState(target);

  useEffect(() => {
    if (!match) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame;
    let started = false;
    const run = () => {
      started = true;
      const begin = performance.now();
      const tick = (now) => {
        const t = Math.min((now - begin) / DURATION_MS, 1);
        const eased = 1 - Math.pow(1 - t, 3); // fast start, gentle finish
        setShown(Math.round(target * eased));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      setShown(0);
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          observer.disconnect();
          run();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {shown}
      {suffix}
    </span>
  );
}
