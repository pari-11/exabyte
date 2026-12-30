export const site = {
  // Kit discount switch: true shows the sale prices (with the original price
  // crossed out in red). Set it to false to show the normal prices again.
  discountActive: true,
  // When the countdown timers run out: 1 am on 1 January 2027, India time.
  saleEnds: "2027-01-01T01:00:00+05:30",
  // Christmas switch: true gives the homepage stat cards their red, snowy look.
  // Set it to false to go back to normal.
  christmas: true,
  name: "Exabyte Academy",
  // The live address, used in the sitemap.
  url: "https://exabyte-academy.in",
  tagline: "Learn. Build. Innovate.",
  phone: "+91 90759 42631",
  footerPhones: ["+91 90759 42631", "+91 98508 81431"],
  email: "info@exabyte-academy.in",
  navLinks: [
    { label: "Classes", href: "/courses" },
    { label: "Summer Camp", href: "/robotics-summer-camp" },
    { label: "Aurolynx Robotics Kits", href: "/aurolynx", tone: "peach" },
    { label: "About", href: "/about" },
  ],
  // Shown instead of navLinks on the Aurolynx pages.
  aurolynxNavLinks: [
    { label: "Home", href: "/aurolynx", tone: "peach" },
    { label: "Kits", href: "/aurolynx/kits", tone: "peach" },
    { label: "Exabyte Academy", href: "/" },
  ],
  // Numbers for the homepage trust strip.
  homeStats: [
    { value: "500+", label: "People reached" },
    { value: "100+", label: "Students taught" },
    { value: "15+", label: "Years of teaching" },
  ],
  footerLinks: {
    explore: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Classes", href: "/courses" },
      { label: "Aurolynx", href: "/aurolynx" },
      { label: "Robotics Summer Camp", href: "/robotics-summer-camp" },
      { label: "Enquire Now", href: "/contact" },
    ],
  },
  socialLinks: [
    { label: "Facebook", href: "https://facebook.com/exabyteacademy" },
    { label: "Instagram", href: "https://instagram.com/exabyte_aurolynx" },
    { label: "LinkedIn", href: "https://linkedin.com/company/exabyteacademy" },
    {
      label: "WhatsApp",
      href: "https://wa.me/919075942631?text=Hi%2C%20I%20would%20like%20to%20enquire%20about...",
    },
  ],
  // Community invite links: paste them between the quotes. A button stays
  // hidden on the live site until its link is filled in.
  community: {
    whatsapp: "https://chat.whatsapp.com/BMAZD0w0hTQLm5E6QIpv1J",
    facebook: "https://www.facebook.com/share/g/14u6xHXoTf4/",
  },
  whatsappLink:
    "https://wa.me/919075942631?text=Hi%2C%20I%20would%20like%20to%20enquire%20about...",
};

// A WhatsApp chat link with the message already typed.
export function whatsappUrl(message) {
  return `https://wa.me/919075942631?text=${encodeURIComponent(message)}`;
}
