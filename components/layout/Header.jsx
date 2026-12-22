"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/data/site";
import { useEnquiryModal } from "@/components/enquiry/EnquiryModalProvider";
import { DEMO_TYPE } from "@/lib/enquiryTypes";

function isLinkActive(pathname, href) {
  const path = pathname.replace(/(.)\/$/, "$1"); // drop a trailing slash
  if (href === "/" || href === "/aurolynx") return path === href;
  // "Kits" stays highlighted on each kit's own page.
  if (href === "/aurolynx#kits") {
    return path.startsWith("/aurolynx/") && path !== "/aurolynx/about";
  }
  return path.startsWith(href);
}

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { open } = useEnquiryModal();
  const pathname = usePathname();
  const isAurolynx = pathname.startsWith("/aurolynx");
  const showDemo = !isAurolynx;
  const navLinks = isAurolynx ? site.aurolynxNavLinks : site.navLinks;

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-line">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 flex items-center justify-between h-20">
        <Link
          href={isAurolynx ? "/aurolynx" : "/"}
          className="flex items-center gap-2 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          {isAurolynx ? (
            <>
              <img
                src="/images/aurolynx-mark.png"
                alt=""
                className="h-12 w-auto"
              />
              <span className="flex flex-col gap-1">
                {/* The logo's own lettering: navy, with the gold star inside the O. */}
                <img
                  src="/images/aurolynx-wordmark.png"
                  alt="Aurolynx"
                  className="h-6 w-auto self-start"
                />
                <span className="text-[10px] font-medium uppercase tracking-widest text-[#0b1d52]">
                  Explore <span className="text-[#f2a31b]">•</span> Develop{" "}
                  <span className="text-[#f2a31b]">•</span> Evolve
                </span>
              </span>
            </>
          ) : (
            <span className="flex flex-col leading-tight">
              <span className="font-heading text-xl font-semibold text-ink">
                {site.name}
              </span>
              <span className="text-xs text-navy/70">{site.tagline}</span>
            </span>
          )}
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const active = isLinkActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`inline-block rounded-sm font-body underline-offset-4 transition-transform duration-150 hover:-translate-y-0.5 hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                  active
                    ? `underline decoration-2 ${link.tone === "peach" ? "text-rose" : "text-primary"}`
                    : `no-underline ${link.tone === "peach" && !isAurolynx ? "text-rose" : "text-navy"}`
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className={`hidden md:block ${showDemo ? "" : "invisible"}`}>
          <button
            type="button"
            onClick={() => open({ format: DEMO_TYPE })}
            className="rounded-md bg-primary px-5 py-2.5 font-body text-sm font-medium text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Book a Free Demo
          </button>
        </div>

        <button
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label="Toggle menu"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="md:hidden inline-flex flex-col items-center justify-center gap-1.5 h-10 w-10 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <span
            className={`block h-0.5 w-6 bg-ink transition-transform ${
              isMenuOpen ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-ink transition-opacity ${
              isMenuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-ink transition-transform ${
              isMenuOpen ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="md:hidden w-full border-t border-line bg-white px-4 py-4 flex flex-col gap-4"
        >
          {navLinks.map((link) => {
            const active = isLinkActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`inline-block self-start rounded-sm font-body underline-offset-4 hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                  active
                    ? `underline decoration-2 ${link.tone === "peach" ? "text-rose" : "text-primary"}`
                    : `no-underline ${link.tone === "peach" && !isAurolynx ? "text-rose" : "text-navy"}`
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          {showDemo && (
            <button
              type="button"
              onClick={() => {
                setIsMenuOpen(false);
                open({ format: DEMO_TYPE });
              }}
              className="rounded-md bg-primary px-5 py-2.5 font-body text-sm font-medium text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Book a Free Demo
            </button>
          )}
        </div>
      )}
    </header>
  );
}
