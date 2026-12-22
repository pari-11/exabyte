import { FaWhatsapp } from "react-icons/fa";
import { kitPrice } from "@/components/ui/KitPrice";

// Kits are sold on order: the button opens a WhatsApp chat with the message
// already typed, and payment is arranged there.
const WHATSAPP_NUMBER = "919075942631"; // 91 is India's country code

export default function OrderButton({
  kit,
  className = "",
  label = "Contact us to place an order",
  compact = false,
}) {
  const message = `Hi, I want to place an order for the ${kit.name} (₹${kitPrice(kit).toLocaleString("en-IN")}).`;

  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Order the ${kit.name} on WhatsApp`}
      className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#128c4a] ${compact ? "px-4 py-2" : "px-5 py-3"} text-sm font-semibold text-white transition-colors hover:bg-[#0f7a40] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${className}`}
    >
      <FaWhatsapp size={18} aria-hidden="true" />
      {label}
    </a>
  );
}
