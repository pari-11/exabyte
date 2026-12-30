"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaCheck, FaChevronLeft, FaChevronRight } from "react-icons/fa";

const INTERVAL_MS = 5000;
const SLIDE_MS = 700;
const FADE =
  "linear-gradient(to bottom, transparent 0%, #000 9%, #000 84%, transparent 100%)";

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

  // Phones have no arrows: a sideways swipe changes the slide instead.
  const touchStart = useRef(null);
  const onTouchStart = (e) => {
    const { clientX, clientY } = e.touches[0];
    touchStart.current = e.touches.length === 1 ? { x: clientX, y: clientY } : null;
  };
  const onTouchEnd = (e) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || count < 2) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    // ignore taps and up-and-down scrolling
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;
    if (dx < 0) next();
    else prev();
  };

  // A slide with an `href` can be clicked anywhere; buttons and links on top of
  // it keep doing their own thing.
  const router = useRouter();
  const href = slides[current].href;
  const onClick = (e) => {
    if (href && !e.target.closest("a, button")) router.push(href);
  };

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
      className={`hero-slides ${href ? "cursor-pointer" : ""} relative flex touch-pan-y items-center overflow-hidden text-white lg:h-[min(calc(100svh-5rem),33rem)] lg:min-h-[28rem]`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onClick={onClick}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Picture layer. On phones it runs 6rem past the bottom of the hero and is
          clipped there: that trims the empty space without resizing or moving
          any picture, which are all placed against this layer's height. */}
      <div className="absolute inset-0 bg-ink max-sm:-bottom-24" aria-hidden="true">
        {slides.map((slide, i) => (
          <div key={slide.title}>
            <div
              className="absolute inset-0 hidden lg:block"
              style={{ ...slideStyle(i), background: slide.background }}
            />
            <div
              className={`absolute inset-0 lg:hidden ${slide.phoneClass ?? ""}`}
              style={{
                ...slideStyle(i),
                // a `phoneClass` slide is styled in globals.css instead
                background: slide.phoneClass
                  ? undefined
                  : (slide.phoneBackdrop ??
                    (slide.bgOnly ? slide.background : backdrop(slide))),
              }}
            />
          </div>
        ))}
      </div>

      <div className="relative z-10 w-full pt-10 sm:py-14 lg:pb-16 lg:pt-8">
        {/* Headline layer: all slides share one grid cell, so the height is
            that of the tallest one. */}
        <div className="grid overflow-hidden">
          {slides.map((slide, i) => {
            // one main heading per page, for search engines and screen readers
            const Heading = i === 0 ? "h1" : "h2";
            return (
            <div
              key={slide.title}
              className="col-start-1 row-start-1"
              style={slideStyle(i)}
              aria-hidden={i !== current}
            >
              <div className="mx-auto flex h-full max-w-6xl flex-col px-4 sm:px-6">
                <Heading className="font-heading text-4xl sm:text-5xl font-semibold max-w-3xl leading-[1.15]">
                  {/* the same link for keyboards and screen readers */}
                  {slide.href ? (
                    <Link href={slide.href} tabIndex={i === current ? undefined : -1}>
                      {slide.title}
                    </Link>
                  ) : (
                    slide.title
                  )}
                </Heading>
                <p className="relative z-10 mb-1 mt-3 max-w-xl text-lg text-white/90 lg:mb-0">
                  {slide.text}
                </p>
                {slide.points && (
                  <ul className="mt-4 space-y-2 lg:hidden">
                    {slide.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-center gap-3 rounded-xl border border-white/25 bg-white/10 px-3 py-2 text-sm font-medium"
                      >
                        <FaCheck size={13} className="shrink-0" aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
                {/* Phones: the picture runs edge to edge in a band under the words. */}
                {!slide.bgOnly && !slide.phoneClass && (
                  <div
                    className="-mx-4 mt-auto lg:hidden sm:-mx-6"
                    style={
                      slide.phoneBand
                        ? {
                            aspectRatio: slide.phoneBand.ratio,
                            // nudged up so it starts right under the words
                            transform: "translateY(-3.5rem)",
                            background: `url("${slide.phoneBand.image}") center / 100% 100% no-repeat`,
                            // melt the top and bottom edges into the backdrop
                            WebkitMaskImage: FADE,
                            maskImage: FADE,
                          }
                        : {
                            height: "14rem",
                            background: phonePicture(slide),
                          }
                    }
                    role="img"
                    aria-label=""
                  />
                )}
              </div>
            </div>
            );
          })}
        </div>

        {/* Fixed content: does not move between slides. */}
        {/* On phones the buttons ride up over the lower part of the picture. The
            translate keeps the section height, so no picture shifts.  */}
        <div className="relative mx-auto -mt-12 max-w-6xl -translate-y-[6rem] px-4 sm:mt-0 sm:translate-y-0 sm:px-6">
          {children}
        </div>
      </div>

      {count > 1 && (
        <div
          className="pointer-events-none absolute inset-x-0 bottom-8 z-20 sm:bottom-14 mx-auto flex max-w-6xl items-center justify-end gap-4 px-4 sm:px-6"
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
        </div>
      )}

      {/* Arrows sit at the two sides, faint until pointed at or tabbed to. */}
      {count > 1 &&
        [
          { label: "Previous slide", onClick: prev, Icon: FaChevronLeft, side: "left-0 rounded-r-full xl:left-3 xl:rounded-full" },
          { label: "Next slide", onClick: next, Icon: FaChevronRight, side: "right-0 rounded-l-full xl:right-3 xl:rounded-full" },
        ].map(({ label, onClick, Icon, side }) => (
          <button
            key={label}
            type="button"
            onClick={onClick}
            aria-label={label}
            className={`absolute top-1/2 z-20 hidden h-12 w-6 -translate-y-1/2 sm:flex items-center justify-center xl:h-10 xl:w-10 bg-black/35 text-white opacity-40 transition hover:bg-black/55 hover:opacity-100 focus:outline-none focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-white ${side}`}
          >
            <Icon size={14} aria-hidden="true" />
          </button>
        ))}
    </section>
  );
}
