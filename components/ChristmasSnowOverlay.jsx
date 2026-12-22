import CardSnow from "@/components/home/CardSnow";

// Light snow falling over every page, while `site.christmas` is true. It sits
// above the page but under the nav bar, and never blocks clicks.
export default function ChristmasSnowOverlay() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
      aria-hidden="true"
    >
      <CardSnow seed={11} count={34} fall={1400} slow={2.2} />
    </div>
  );
}
