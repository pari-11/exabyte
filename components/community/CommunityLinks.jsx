"use client";

import { communityLinks } from "@/lib/community";

// `compact` puts short buttons side by side, for the popup.
export default function CommunityButtons({ className = "", compact = false }) {
  return (
    <div className={`flex flex-wrap justify-center ${compact ? "gap-2" : "gap-3"} ${className}`}>
      {communityLinks.map(({ name, href, icon: Icon, color }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Join on ${name}`}
          className={`inline-flex items-center justify-center gap-2 rounded-full py-2.5 ${compact ? "flex-1 px-2" : "px-5"} text-sm font-semibold text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${color}`}
        >
          <Icon size={16} aria-hidden="true" />
          {compact ? name : `Join on ${name}`}
        </a>
      ))}
    </div>
  );
}
