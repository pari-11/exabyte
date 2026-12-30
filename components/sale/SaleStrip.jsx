"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Countdown from "@/components/sale/Countdown";
import PartyPopper from "@/components/sale/PartyPopper";
import { site } from "@/data/site";
import { biggestSaving, lowestPrice } from "@/lib/sale";

// The year-end sale line under the header, on every page.
export default function SaleStrip() {
  // The Aurolynx pages are the shop already, so they get no "Shop now" button.
  const isAurolynx = usePathname().startsWith("/aurolynx");
  if (!site.discountActive) return null;

  return (
    <Link
      href="/aurolynx/kits"
      className="relative z-40 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 bg-gradient-to-r sm:gap-x-3 from-[#8f1f2b] via-[#c8323c] to-[#8f1f2b] px-2 py-1.5 text-center text-[11px] font-semibold sm:text-sm text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
    >
      <PartyPopper className="h-6 w-6" />
      <span className="font-heading font-bold uppercase tracking-wide text-[#ffe08a]">
        Year-End Sale
      </span>
      <span aria-hidden="true">•</span>
      <span>Kits starting from {lowestPrice}</span>
      <span aria-hidden="true">•</span>
      <span className="font-bold text-[#ffe08a]">Save up to {biggestSaving}</span>
      <Countdown compact className="rounded bg-black/25 px-2 py-0.5" />
      {!isAurolynx && (
        <span className="rounded-full bg-white px-3 py-0.5 text-xs font-bold uppercase text-[#8f1f2b]">
          Shop now →
        </span>
      )}
    </Link>
  );
}
