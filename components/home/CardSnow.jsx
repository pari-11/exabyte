// A few snowflakes drifting down inside a card (or, in a fixed full-screen
// wrapper, over the whole page; `fall` is how far they travel, `slow` stretches
// the time they take). Put it inside a parent that is
// `relative overflow-hidden`; it never blocks clicks. Fixed numbers (no random
// ones) so the server and the browser draw the same thing. `seed` makes each
// card's snow different.
export default function CardSnow({ seed = 0, count = 14, fall = 300, slow = 1 }) {
  const flakes = Array.from({ length: count }, (_, i) => {
    const n = i + seed * 7;
    return {
      left: (n * 37 + 11) % 100,
      size: 3 + ((n * 5) % 4),
      delay: -((n * 1.3) % 9),
      duration: 6 + ((n * 3) % 6),
      drift: ((n * 13) % 40) - 20,
      opacity: 0.5 + ((n * 7) % 5) / 10,
    };
  });
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {flakes.map((f, i) => (
        <span
          key={i}
          className="snowflake absolute top-0 rounded-full bg-white"
          style={{
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            opacity: f.opacity,
            animationDuration: `${f.duration * slow}s`,
            animationDelay: `${f.delay}s`,
            "--drift": `${f.drift}px`,
            "--fall": `${fall}px`,
          }}
        />
      ))}
    </div>
  );
}
