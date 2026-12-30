import { kitsImage, pageMetadata } from "@/lib/seo";
import SnowCap from "@/components/home/SnowCap";
import SnowDrift from "@/components/home/SnowDrift";
import Link from "next/link";
import { FaChevronRight } from "react-icons/fa";
import Section from "@/components/ui/Section";
import { site } from "@/data/site";
import InViewCard from "@/components/ui/InViewCard";
import PartyPopper from "@/components/sale/PartyPopper";
import { biggestSaving } from "@/lib/sale";
import Countdown from "@/components/sale/Countdown";
import SaveTag from "@/components/sale/SaveTag";
import KitPrice from "@/components/ui/KitPrice";
import OrderButton from "@/components/ui/OrderButton";
import SectionDivider from "@/components/ui/SectionDivider";
import { kits, kitAudience } from "@/data/kits";

// Every card shows the closed Aurolynx box. A kit with `cardHoverImage` in
// data/kits.js fades to that picture on hover (or keyboard focus).
const defaultCardImage = {
  src: "/images/aurolynx-box.jpg",
  alt: "Aurolynx Robotics & STEM Learning Kit box",
};

export const metadata = pageMetadata({
  title: "Robotics & Electronics Kits for Kids | Aurolynx",
  description:
    "Aurolynx learning kits: electricity, 7 segment display, electronic components and robot car. See prices and order on WhatsApp.",
  path: "/aurolynx/kits/",
  image: kitsImage,
});

const xmas = site.christmas;

export default function AurolynxKitsPage() {
  return (
    <main>
      <Section background="white" id="kits" className="scroll-mt-20">
        <p className="text-sm font-medium uppercase text-rose">
          Explore. Experiment. Innovate.
        </p>
        <h1 className="mt-1 font-heading text-2xl sm:text-3xl font-semibold text-ink">
          Our Learning Kits
        </h1>
        {site.discountActive && (
          <div className="mt-4 flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-[#8f1f2b] via-[#c8323c] to-[#8f1f2b] px-4 py-5 text-center text-white shadow-lg sm:gap-8">
            <PartyPopper className="h-10 w-10 sm:h-16 sm:w-16" />
            <div>
              <p className="font-heading text-2xl font-bold uppercase tracking-wide text-[#ffe08a] sm:text-4xl">
                Year-End Sale
              </p>
              <p className="mt-1 font-heading text-base font-semibold sm:text-xl">
                Big ideas, smaller prices!
              </p>
              <p className="mt-1 text-sm text-white/90 sm:text-base">
                Save up to {biggestSaving} on learning kits · Limited period offer
              </p>
            </div>
            <PartyPopper className="h-10 w-10 -scale-x-100 sm:h-16 sm:w-16" />
          </div>
        )}
        <Countdown className="mt-6 text-center text-[#8f1f2b]" />
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {kits.map((kit, i) => (
            <InViewCard
              key={kit.slug}
              className={`group relative flex flex-col rounded-2xl border shadow-sm transition-all duration-300 ease-out motion-safe:hover:-translate-y-2 hover:border-peach hover:shadow-xl motion-safe:focus-within:-translate-y-2 focus-within:shadow-xl motion-safe:data-[active]:-translate-y-2 data-[active]:border-peach data-[active]:shadow-xl ${
                xmas
                  ? "border-[#2a3a72] bg-gradient-to-b from-[#16275a] to-[#0c1738]"
                  : "border-peach-line bg-white"
              }`}
            >
              <Link
                href={`/aurolynx/${kit.slug}`}
                className="flex flex-1 flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
              >
                <div className="relative aspect-[3/2] overflow-hidden rounded-t-[calc(1rem-1px)] bg-peach-soft">
                  <img
                    src={(kit.cardImage ?? defaultCardImage).src}
                    alt={(kit.cardImage ?? defaultCardImage).alt}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  {kit.cardHoverImage && (
                    <img
                      src={kit.cardHoverImage.src}
                      alt={kit.cardHoverImage.alt}
                      className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 ease-in-out group-hover:opacity-100 group-focus-within:opacity-100 group-data-[active]:opacity-100"
                    />
                  )}
                  {xmas && <SnowCap />}
                </div>
                <div className="flex flex-1 items-start justify-between gap-3 p-5">
                  <div>
                    <span
                      className={`font-heading text-sm font-semibold ${
                        xmas ? "text-[#ffd166]" : "text-peach-deep"
                      }`}
                    >
                      {kit.number}
                    </span>
                    <h3
                      className={`mt-1 font-heading text-lg font-semibold group-hover:underline group-data-[active]:underline ${
                        xmas ? "text-white" : "text-ink"
                      }`}
                    >
                      {kit.name}
                    </h3>
                    <p
                      className={`mt-2 text-sm ${
                        xmas ? "text-white/75" : "text-navy/80"
                      }`}
                    >
                      {kit.description}
                    </p>
                  </div>
                  <FaChevronRight
                    size={16}
                    className={`shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-data-[active]:translate-x-1 ${
                      xmas ? "text-[#ffd166]" : "text-peach-deep"
                    }`}
                    aria-hidden="true"
                  />
                </div>
              </Link>
              <div
                className={`relative flex items-center justify-between gap-2 border-t px-4 py-4 ${
                  xmas ? "border-[#2a3a72]" : "border-peach-line"
                }`}
              >
                <div>
                  <p
                    className={`text-lg font-semibold ${
                      xmas ? "text-white" : "text-ink"
                    }`}
                  >
                    <KitPrice kit={kit} onDark={xmas} />
                  </p>
                  <SaveTag kit={kit} className="mt-1" />
                </div>
                <OrderButton kit={kit} label="Order" compact />
              </div>
            </InViewCard>
          ))}
        </div>
      </Section>

      <SectionDivider variant="aurolynx" />

      <Section
        background="none"
        className={`relative overflow-hidden ${
          xmas ? "bg-gradient-to-b from-[#7a1c26] to-[#5e141d]" : "bg-peach-soft"
        }`}
      >
        <h2
          className={`font-heading text-2xl sm:text-3xl font-semibold ${
            xmas ? "!text-[#fbf3e0]" : "text-ink"
          }`}
        >
          Learn by doing. Build by exploring.
        </h2>
        <p
          className={`mt-3 max-w-2xl ${xmas ? "text-[#f6ead2]/90" : "text-navy/80"}`}
        >
          Build curiosity, logical thinking, problem-solving and
          creativity — one experiment at a time.
        </p>
        <p
          className={`mt-6 text-sm font-medium uppercase ${
            xmas ? "text-[#f2c66d]" : "text-rose"
          }`}
        >
          For {kitAudience.join(" · ")}
        </p>
        {xmas && <SnowDrift />}
      </Section>
    </main>
  );
}
