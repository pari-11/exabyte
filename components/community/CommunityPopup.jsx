"use client";

import { useEffect, useState } from "react";
import CommunityButtons from "@/components/community/CommunityLinks";
import { communityLinks } from "@/lib/community";

const DELAY = 10_000;
const RETRY = 5_000;
const QUIET_FOR = 7 * 24 * 60 * 60 * 1000; // one week
// When the visitor last chose "Don't show again".
const HIDDEN_KEY = "exabyte-community-hidden";

// True while the visitor is typing, has the enquiry box open or is in the menu.
function isBusy() {
  return Boolean(
    document.activeElement?.matches("input, textarea, select") ||
      document.querySelector('[aria-modal="true"], [aria-controls="mobile-menu"][aria-expanded="true"]')
  );
}

function isHidden() {
  try {
    return Date.now() - Number(localStorage.getItem(HIDDEN_KEY)) < QUIET_FOR;
  } catch {
    return false;
  }
}

// A small card in the corner of the homepage; the page stays usable behind it.
export default function CommunityPopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (communityLinks.length === 0) return;
    let timer;
    const tryOpen = () => {
      if (isHidden()) return;
      if (isBusy()) {
        timer = setTimeout(tryOpen, RETRY);
        return;
      }
      setIsOpen(true);
    };
    timer = setTimeout(tryOpen, DELAY);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === "Escape" && setIsOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen]);

  if (!isOpen) return null;

  const hideForAWeek = () => {
    try {
      localStorage.setItem(HIDDEN_KEY, String(Date.now()));
    } catch {
      // Storage is blocked: just close it for now.
    }
    setIsOpen(false);
  };

  return (
    <aside
      aria-label="Join our community"
      className="community-pop fixed bottom-3 right-3 z-40 w-[calc(100%-1.5rem)] max-w-[30rem] rounded-3xl bg-gradient-to-br from-[#ffd76a] via-[#de7383] to-[#0047b8] p-[3px] text-left shadow-2xl sm:bottom-6 sm:right-6"
    >
      <div className="flex overflow-hidden rounded-[21px] bg-white">
        <div className="relative flex w-14 shrink-0 items-center justify-center bg-gradient-to-br from-[#14224d] to-[#0047b8] sm:w-32">
          <span aria-hidden="true" className="absolute left-2 top-3 text-lg text-[#ffd76a]">✦</span>
          <span aria-hidden="true" className="absolute bottom-3 right-2 text-sm text-[#ffd76a]">✦</span>
          <span aria-hidden="true" className="community-bot flex h-10 w-10 items-center justify-center rounded-full bg-white text-2xl shadow-lg sm:h-20 sm:w-20 sm:text-5xl">
            🤖
          </span>
        </div>
        <div className="min-w-0 flex-1 px-3 pb-2 pt-4 sm:px-4">
          {/* globals.css colours headings, so this is a paragraph. */}
          <p className="pr-8 font-heading text-lg font-semibold leading-snug text-ink">
            Got a young <span className="text-primary">inventor</span> at home?
          </p>
          <p className="mt-1 text-sm text-navy/80">
            Join our community for exciting updates, project ideas and offers.
          </p>
          <CommunityButtons compact className="mt-3" />
          <div className="text-center">
            <button
              type="button"
              onClick={hideForAWeek}
              className="mt-1 rounded-sm px-2 py-1 text-xs text-navy/60 underline underline-offset-2 hover:text-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Don&apos;t show again
            </button>
          </div>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setIsOpen(false)}
        aria-label="Close"
        className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full text-2xl leading-none text-navy/70 hover:bg-sky focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        ×
      </button>
    </aside>
  );
}
