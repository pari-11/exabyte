"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const INTERVAL_MS = 5000;
const SLIDE_MS = 700;

// The colour fade of a slide's background, without its picture.
function backdrop(slide) {
  const i = slide.background.indexOf("linear-gradient");
  return i === -1 ? "#0f2a5e" : slide.background.slice(i);
}

// The same background with the picture centred, for the phone picture block.
function phonePicture(slide) {
  return (slide.phoneBackground ?? slide.background)
    .replace("right center / auto 100%", "center / contain")
    .replace("right center / cover", "center / cover");
}

// A hero whose picture AND headline slide away together to the left, while
// `children` (the fixed buttons) stay put on top. Each slide is
// { background, title, text } where `background` is a CSS `background` value
// for the picture layer. Controls appear with 2+ slides. It advances by
// itself, pauses while the pointer is over the hero, and does not
// auto-advance for visitors who prefer reduced motion.
export default function HeroSlides({ slides, children }) {
  const count = slides.length;
  const [current, setCurrent] = useState(0);
  const [incoming, setIncoming] = useState(null);
  const [direction, setDirection] = useState(1); // 1 = slide away to the left
  const [animating, setAnimating] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const timer = useRef(null);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(query.matches);
    const onChange = (event) => setReduceMotion(event.matches);
    query.addEventListener("change", onChange);
    return () => {
      query.removeEventListener("change", onChange);
      clearTimeout(timer.current);
    };
  }, []);

  // Fetch every slide picture up front. Pictures on hidden slides are not
  // always loaded by the browser, which left a blank slide when it slid in.
  // Auto-advance waits until they are all in (or failed), so it never slides
  // to a picture that is still loading.
  useEffect(() => {
    const urls = slides.flatMap((slide) =>
      [...slide.background.matchAll(/url\(["']?([^"')]+)["']?\)/g)].map((m) => m[1]),
    );
    let cancelled = false;
    Promise.all(
      urls.map(
        (src) =>
          new Promise((resolve) => {
            const img = new Image();
            img.onload = img.onerror = () => resolve();
            img.src = src;
          }),
      ),
    ).then(() => !cancelled && setLoaded(true));
    // Do not wait forever on a slow connection.
    const fallback = setTimeout(() => !cancelled && setLoaded(true), 8000);
    return () => {
      cancelled = true;
      clearTimeout(fallback);
    };
  }, [slides]);

  const goTo = useCallback(
    (target, dir) => {
      if (incoming !== null || target === current) return;
      setDirection(dir);
      setIncoming(target);
      // Two frames: first paint the incoming slide off-screen, then animate.
      requestAnimationFrame(() => requestAnimationFrame(() => setAnimating(true)));
      timer.current = setTimeout(() => {
        setCurrent(target);
        setIncoming(null);
        setAnimating(false);
      }, SLIDE_MS + 50);
    },
    [current, incoming],
  );

  const next = useCallback(() => goTo((current + 1) % count, 1), [goTo, current, count]);
  const prev = useCallback(() => goTo((current - 1 + count) % count, -1), [goTo, current, count]);

  useEffect(() => {
    if (!loaded || paused || reduceMotion || count < 2) return;
    const id = setInterval(next, INTERVAL_MS);
    return () => clearInterval(id);
  }, [loaded, paused, reduceMotion, count, next]);

  // Where a slide sits: the current one, the incoming one, or hidden.
  const slideStyle = (i) => {
    let x = null;
    if (i === current) x = animating ? -direction * 100 : 0;
    else if (i === incoming) x = animating ? 0 : direction * 100;
    return {
      transform: `translateX(${x ?? 0}%)`,
      visibility: x === null ? "hidden" : "visible",
      transition: animating ? `transform ${SLIDE_MS}ms ease-in-out` : "none",
    };
  };

  return (
    <section
      className="hero-slides relative flex items-center overflow-hidden text-white lg:h-[min(calc(100svh-5rem),33rem)] lg:min-h-[28rem]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Picture layer */}
      <div className="absolute inset-0 bg-ink" aria-hidden="true">
        {slides.map((slide, i) => (
          <div key={slide.title}>
            <div
              className="absolute inset-0 hidden lg:block"
              style={{ ...slideStyle(i), background: slide.background }}
            />
            <div
              className="absolute inset-0 lg:hidden"
              style={{ ...slideStyle(i), background: backdrop(slide) }}
            />
          </div>
        ))}
      </div>

      <div className="relative z-10 w-full pb-24 pt-10 sm:py-14 lg:pb-16 lg:pt-8">
        {/* Headline layer: all slides share one grid cell, so the height is
            that of the tallest one. */}
        <div className="grid overflow-hidden">
          {slides.map((slide, i) => (
            <div
              key={slide.title}
              className="col-start-1 row-start-1"
              style={slideStyle(i)}
              aria-hidden={i !== current}
            >
              <div className="mx-auto max-w-6xl px-4 sm:px-6">
                <h1 className="font-heading text-4xl sm:text-5xl font-semibold max-w-3xl leading-[1.15]">
                  {slide.title}
                </h1>
                <p className="mt-3 max-w-xl text-lg text-white/90">
                  {slide.text}
                </p>
                {/* Phones: the picture gets its own block under the words. */}
                <div
                  className="mt-5 h-52 rounded-2xl shadow-lg sm:h-64 lg:hidden"
                  style={{ background: phonePicture(slide) }}
                  role="img"
                  aria-label=""
                />
              </div>
            </div>
          ))}
        </div>

        {/* Fixed content: does not move between slides. */}
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {children}
        </div>
      </div>

      {count > 1 && (
        <div
          className="pointer-events-none absolute inset-x-0 bottom-4 z-20 sm:bottom-14 mx-auto flex max-w-6xl items-center justify-end gap-4 px-4 sm:px-6"
          role="group"
          aria-label="Slideshow controls"
        >
          <div className="pointer-events-auto flex gap-2">
            {slides.map((slide, i) => (
              <button
                key={slide.title}
                type="button"
                onClick={() => goTo(i, i > current ? 1 : -1)}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === current}
                className={`h-2.5 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                  i === current ? "w-6 bg-white" : "w-2.5 bg-white/50"
                }`}
              />
            ))}
          </div>
          <div className="pointer-events-auto flex gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous slide"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-black/35 text-white transition-colors hover:bg-black/55 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <FaChevronLeft size={14} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next slide"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-black/35 text-white transition-colors hover:bg-black/55 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <FaChevronRight size={14} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
