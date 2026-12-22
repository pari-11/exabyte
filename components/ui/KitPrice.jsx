import { site } from "@/data/site";

// A kit's price. While the discount is on (`site.discountActive`), the original
// price is shown with a red diagonal slash across it, followed by the sale price.
export function kitPrice(kit) {
  return site.discountActive && kit.salePrice ? kit.salePrice : kit.price;
}

const inr = (n) => `₹${n.toLocaleString("en-IN")}`;

export default function KitPrice({
  kit,
  className = "",
  oldClassName = "",
  onDark = false,
}) {
  if (site.discountActive && kit.salePrice) {
    return (
      <span className={`whitespace-nowrap ${className}`}>
        <span className={`relative mr-2.5 inline-block ${
            onDark ? "text-white/65" : "text-navy/60"
          } ${oldClassName}`}>
          <span className="sr-only">Was </span>
          {inr(kit.price)}
          {/* a red diagonal slash across the old price */}
          <span
            className="absolute -left-1 -right-1 top-1/2 h-[2.5px] -translate-y-1/2 -rotate-[14deg] rounded-full bg-red-600"
            aria-hidden="true"
          />
        </span>
        <span className="sr-only">Now </span>
        {inr(kit.salePrice)}
      </span>
    );
  }
  return <span className={`whitespace-nowrap ${className}`}>{inr(kit.price)}</span>;
}
