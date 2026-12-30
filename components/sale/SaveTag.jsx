import { site } from "@/data/site";

// "Save ₹150" on a discounted kit. Shows nothing when the sale is off.
export default function SaveTag({ kit, className = "" }) {
  if (!site.discountActive || !kit.salePrice) return null;

  return (
    <span
      className={`inline-block whitespace-nowrap rounded-md bg-gradient-to-r from-[#fbe7b0] to-[#f3cd72] px-2.5 py-1 text-xs font-bold text-[#4a2e05] ${className}`}
    >
      You save ₹{(kit.price - kit.salePrice).toLocaleString("en-IN")}
    </span>
  );
}
