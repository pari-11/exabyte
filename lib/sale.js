import { kits } from "@/data/kits";

const rupees = (n) => `₹${n.toLocaleString("en-IN")}`;

// Both worked out from data/kits.js, so they follow any price change.
export const lowestPrice = rupees(Math.min(...kits.map((kit) => kit.salePrice ?? kit.price)));
export const biggestSaving = rupees(
  Math.max(...kits.map((kit) => (kit.salePrice ? kit.price - kit.salePrice : 0))),
);
