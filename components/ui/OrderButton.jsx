import { FaWhatsapp } from "react-icons/fa";

// Kits are sold on order: the button opens a WhatsApp chat with the message
// already typed, and payment is arranged there.
const WHATSAPP_NUMBER = "919075942631"; // 91 is India's country code

export default function OrderButton({ kit, className = "" }) {
  const message = `Hi, I want to place an order for the ${kit.name}.`;

  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#128c4a] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0f7a40] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${className}`}
    >
      <FaWhatsapp size={18} aria-hidden="true" />
      Contact us to place an order
    </a>
  );
}
