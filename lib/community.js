import { FaFacebookF, FaWhatsapp } from "react-icons/fa";
import { site } from "@/data/site";

// Only links that are filled in. While developing, empty ones still show (as
// "#") so the design can be checked.
export const communityLinks = [
  { name: "WhatsApp", href: site.community.whatsapp, icon: FaWhatsapp, color: "bg-[#128c4a] hover:bg-[#0f7a40]" },
  { name: "Facebook", href: site.community.facebook, icon: FaFacebookF, color: "bg-[#1565d8] hover:bg-[#1155b8]" },
]
  .filter((link) => link.href || process.env.NODE_ENV === "development")
  .map((link) => ({ ...link, href: link.href || "#" }));
