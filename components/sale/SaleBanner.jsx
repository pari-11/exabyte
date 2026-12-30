import Link from "next/link";
import Countdown from "@/components/sale/Countdown";
import KitPrice from "@/components/ui/KitPrice";
import SaveTag from "@/components/sale/SaveTag";
import { site } from "@/data/site";
import { kits } from "@/data/kits";
import { biggestSaving } from "@/lib/sale";

// The big year-end sale block: every kit with its old and new price.
export default function SaleBanner() {
  if (!site.discountActive) return null;

  return (
    <section
      aria-labelledby="sale-heading"
      className="bg-gradient-to-b from-[#8f1f2b] to-[#5e141d] px-4 py-12 text-center text-white sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-bold uppercase tracking-widest text-[#ffe08a]">
          ✦ Limited-period offer ✦
        </p>
        <h2
          id="sale-heading"
          className="mt-2 font-heading text-5xl font-bold uppercase !text-[#fbf3e0] sm:text-7xl"
        >
          Year-End <span className="text-[#ffc55c]">Sale</span>
        </h2>
        <p className="mt-4 inline-block rounded-full bg-gradient-to-r from-[#fbe7b0] to-[#f3cd72] px-6 py-2 font-heading text-2xl font-bold uppercase text-[#5e141d] shadow-lg sm:text-3xl">
          Save up to {biggestSaving}
        </p>
        <p className="mt-4 text-base text-white/90">
          Special year-end prices on all our learning kits. Give your
          child&apos;s curiosity a head start!
        </p>

        <Countdown className="mt-6 text-[#fbf3e0]" />

        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {kits.map((kit) => (
            <li key={kit.slug}>
              <Link
                href={`/aurolynx/${kit.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white text-ink shadow-lg transition-transform duration-200 hover:-translate-y-1 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#ffc55c]"
              >
                <span className="relative block">
                  <img
                    src={kit.cardHoverImage.src}
                    alt=""
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover"
                  />
                </span>
                <span className="flex flex-1 flex-col justify-between gap-1 p-3">
                  <span className="text-sm font-semibold group-hover:underline">
                    {kit.name}
                  </span>
                  <span className="text-xl font-bold text-[#8f1f2b]">
                    <KitPrice kit={kit} oldClassName="text-sm font-medium" />
                  </span>
                  <SaveTag kit={kit} className="mt-1 self-center" />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/aurolynx/kits"
          className="mt-8 inline-block rounded-full bg-[#ffc55c] px-8 py-3 font-heading text-base font-bold text-[#5e141d] shadow-lg transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-4 focus-visible:ring-white"
        >
          Grab the offer →
        </Link>
      </div>
    </section>
  );
}
