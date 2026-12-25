"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { site } from "@/data/site";
import { communityLinks } from "@/lib/community";

const socialIcons = {
  Facebook: FaFacebookF,
  Instagram: FaInstagram,
  LinkedIn: FaLinkedinIn,
  WhatsApp: FaWhatsapp,
};

export default function Footer() {
  const year = new Date().getFullYear();
  const pathname = usePathname();
  const isAurolynx = pathname.startsWith("/aurolynx");
  const exploreLinks = isAurolynx
    ? site.footerLinks.explore.filter((link) => link.label !== "Enquire Now")
    : site.footerLinks.explore;

  return (
    <footer
      className={`footer-gradient ${isAurolynx ? "footer-gradient-rose" : ""} text-white`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        <div className="flex items-center gap-3">
          {/* The emblem is drawn for a light background, so it sits on a
              white circle. */}
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white">
            <img src="/images/exabyte-mark.png" alt="" className="w-11" />
          </span>
          <div>
            <p className="font-heading text-xl font-semibold">{site.name}</p>
            <p className="mt-1 text-sm text-sky/80">Stay Connected</p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
          <div>
            <p className="font-heading text-sm font-semibold uppercase tracking-wide text-sky">
              Explore
            </p>
            <ul className="mt-4 flex flex-col gap-2">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/90 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-footer hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-heading text-sm font-semibold uppercase tracking-wide text-sky">
              <Link
                href="/contact"
                className="rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-footer hover:text-accent"
              >
                Contact Us
              </Link>
            </p>
            <ul className="mt-4 flex flex-col gap-2 text-sm text-white/90">
              {site.footerPhones.map((phone) => (
                <li key={phone}>{phone}</li>
              ))}
              <li>{site.email}</li>
            </ul>
            <div className="mt-5 flex items-center gap-4">
              {site.socialLinks.map((link) => {
                const Icon = socialIcons[link.label];
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    className="text-sky rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-footer hover:text-accent"
                  >
                    {Icon && <Icon size={20} />}
                  </a>
                );
              })}
            </div>
            {communityLinks.length > 0 && (
              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-white/90">
                <span className="font-semibold text-sky">Join our community:</span>
                {communityLinks.map(({ name, href, icon: Icon }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-sm hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-footer"
                  >
                    <Icon size={14} aria-hidden="true" />
                    {name}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 border-t border-white/20 pt-6">
          <p className="text-sm text-white/70">
            © {year} {site.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
