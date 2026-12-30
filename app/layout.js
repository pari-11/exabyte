import JsonLd from "@/components/JsonLd";
import Script from "next/script";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { EnquiryModalProvider } from "@/components/enquiry/EnquiryModalProvider";
import SaleStrip from "@/components/sale/SaleStrip";
import ChristmasSnowOverlay from "@/components/ChristmasSnowOverlay";
import { site } from "@/data/site";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  // makes the page and preview-image addresses above full ones
  metadataBase: new URL(site.url),
  title: "Exabyte Academy | Robotics & STEM Classes in Pune",
  description:
    "Hands-on robotics and STEM classes for kids in Pune, and Aurolynx learning kits.",
};

// Tells search engines who runs the site and where.
const organisation = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: site.name,
  url: site.url,
  email: site.email,
  telephone: site.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Bund Garden",
    addressLocality: "Pune",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  areaServed: "Pune",
  sameAs: site.socialLinks
    .filter((link) => link.label !== "WhatsApp")
    .map((link) => link.href),
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-body">
        <JsonLd data={organisation} />
        {site.christmas && <ChristmasSnowOverlay />}
        <EnquiryModalProvider>
          <Header />
          <SaleStrip />
          {children}
          <Footer />
        </EnquiryModalProvider>
        {/* Cloudflare Web Analytics: counts visits without cookies. Left out
            while developing, so test visits are not counted. */}
        {process.env.NODE_ENV === "production" && (
          <Script
            type="module"
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon='{"token": "1e58cf26251145688cbc5375810c399d"}'
          />
        )}
      </body>
    </html>
  );
}
