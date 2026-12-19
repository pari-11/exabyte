"use client";

import { useState } from "react";

// Shop-style photo viewer: one large photo, thumbnails to switch between them,
// and hover-to-zoom for a mouse.
export default function ProductGallery({ photos }) {
  const [selected, setSelected] = useState(0);
  const [zoom, setZoom] = useState(null);
  const photo = photos[selected];

  function handlePointerMove(event) {
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * 100;
    const y = ((event.clientY - box.top) / box.height) * 100;
    setZoom(`${x}% ${y}%`);
  }

  return (
    <div className="flex flex-col-reverse gap-3 sm:flex-row">
      {photos.length > 1 && (
        <div className="flex gap-3 sm:flex-col">
          {photos.map((item, i) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setSelected(i)}
              onMouseEnter={() => setSelected(i)}
              aria-label={`Show photo ${i + 1}: ${item.alt}`}
              aria-pressed={i === selected}
              className={`h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 bg-white p-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                i === selected ? "border-peach-deep" : "border-navy/30"
              }`}
            >
              <img src={item.src} alt="" className="h-full w-full object-contain" />
            </button>
          ))}
        </div>
      )}
      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setZoom(null)}
        className="aspect-square min-w-0 flex-1 cursor-zoom-in overflow-hidden rounded-xl border-2 border-navy/30 bg-white"
      >
        <img
          src={photo.src}
          alt={photo.alt}
          style={zoom ? { transform: "scale(2.2)", transformOrigin: zoom } : undefined}
          className="h-full w-full object-contain p-2"
        />
      </div>
    </div>
  );
}
