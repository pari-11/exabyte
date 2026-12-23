"use client";

import { useEffect, useRef, useState } from "react";

// An <article> that stands in for hover on touch screens: while it crosses the
// middle of the screen it gets `data-active`, which the card's styles treat
// like hover. Screens with a mouse are left to real hover.
export default function InViewCard({ children, ...props }) {
  const ref = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(hover: none)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <article ref={ref} data-active={active || undefined} {...props}>
      {children}
    </article>
  );
}
