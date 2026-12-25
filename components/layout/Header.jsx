"use client";

import HangingStar from "@/components/home/HangingStar";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/data/site";
import { useEnquiryModal } from "@/components/enquiry/EnquiryModalProvider";
import { DEMO_TYPE } from "@/lib/enquiryTypes";

const ring =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2";

// Every link looks the same: plain text, underlined when active. Only the
// Aurolynx link is tinted rose, to mark the kits side of the business.
function linkClasses(link, active, isAurolynx, mobile) {
  const base = `inline-block whitespace-nowrap rounded-sm font-body underline-offset-4 hover:text-primary ${ring}`;
  const motion = mobile
    ? " self-start"
    : " transition-transform duration-150 hover:-translate-y-0.5";
  const color = link.tone === "peach" && !isAurolynx ? "text-rose" : "text-navy";
  return `${base}${motion} ${
    active
      ? `underline decoration-2 ${link.tone === "peach" ? "text-rose" : "text-primary"}`
      : `no-underline ${color}`
  }`;
}

function isLinkActive(pathname, href) {
  const path = pathname.replace(/(.)\/$/, "$1"); // drop a trailing slash
  if (href === "/" || href === "/aurolynx") return path === href;
  // "Kits" stays highlighted on each kit's own page.
  if (href === "/aurolynx/kits") {
    return path.startsWith("/aurolynx/");
  }
  return path.startsWith(href);
}

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { open } = useEnquiryModal();
  const pathname = usePathname();
  const isAurolynx = pathname.startsWith("/aurolynx");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const showDemo = !isAurolynx;
  const navLinks = isAurolynx ? site.aurolynxNavLinks : site.navLinks;

  return (
    <header className={`sticky top-0 z-50 bg-white border-b border-line transition-shadow duration-200 ${
        scrolled ? "shadow-md" : ""
      }`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 flex items-center justify-between h-20">
        <Link
          href={isAurolynx ? "/aurolynx" : "/"}
          aria-label={isAurolynx ? "Aurolynx" : site.name}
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
            <>
              <img
                src="/images/exabyte-mark.png"
                alt=""
                className="h-10 w-auto sm:h-12"
              />
              {/* The logo's own lettering, as on the Aurolynx pages. Tablets
                  only have room for the emblem beside the menu. */}
              <span className="flex flex-col gap-1 whitespace-nowrap md:hidden lg:flex">
                <img
                  src="/images/exabyte-wordmark.png"
                  alt={site.name}
                  className="h-4 w-auto self-start"
                />
                <span className="text-[10px] font-medium uppercase tracking-widest text-[#0b1d52]">
                  Explore <span className="text-[#f2a31b]">•</span> Develop{" "}
                  <span className="text-[#f2a31b]">•</span> Evolve
                </span>
              </span>
            </>
          )}
        </Link>

        <nav className="hidden md:flex items-center gap-6 lg:gap-8">
          {navLinks.map((link) => {
            const active = isLinkActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={linkClasses(link, active, isAurolynx, false)}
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
            Enquire Now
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
                className={linkClasses(link, active, isAurolynx, true)}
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
              Enquire Now
            </button>
          )}
        </div>
      )}
      {site.christmas && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-full hidden xl:block"
          style={{ left: 24 }}
        >
          <HangingStar length={90} />
        </div>
      )}
      {site.christmas && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-full hidden xl:block"
          style={{ right: 24 }}
        >
          <HangingStar length={90} style={{ animationDelay: "-2s" }} />
        </div>
      )}
    </header>
  );
}
