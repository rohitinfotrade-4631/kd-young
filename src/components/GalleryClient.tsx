"use client";

import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import type { GalleryItem } from "@/lib/types";

const FILTERS = [
  "All Photos",
  "Interior",
  "Exterior",
  "Food",
  "Burgers",
  "Pizza",
  "Chicken Specials",
  "Drinks",
  "Desserts",
  "Videos",
];

export function GalleryClient({ items }: { items: GalleryItem[] }) {
  const [filter, setFilter] = useState("All Photos");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filtered = items.filter((item) => {
    if (filter === "All Photos") return true;
    if (filter === "Videos") return item.media_type === "video";
    return item.category.toLowerCase() === filter.toLowerCase();
  });

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight")
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % filtered.length
        );
      if (e.key === "ArrowLeft")
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, filtered.length]);

  const activeItem = activeIndex !== null ? filtered[activeIndex] : null;

  return (
    <div>
      {/* Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => {
              setFilter(f);
              setActiveIndex(null);
            }}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
              filter === f
                ? "bg-[#DC843E] text-white shadow-sm"
                : "bg-white text-[#6E696C] shadow-xs hover:bg-[#FCE6CE] hover:text-[#2E262A]"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Masonry Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl bg-white p-12 text-center text-sm text-[#6E696C] shadow-[0_18px_45px_rgba(46,38,42,0.055)]">
          No media in this category yet. Upload photos or videos from the Admin
          Dashboard.
        </div>
      ) : (
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filtered.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => setActiveIndex(idx)}
              className="group relative break-inside-avoid overflow-hidden rounded-2xl bg-white p-2 shadow-[0_18px_45px_rgba(46,38,42,0.06)] cursor-pointer"
            >
              {item.media_type === "video" ? (
                <div className="relative overflow-hidden rounded-xl">
                  <video
                    src={item.media_url}
                    muted
                    playsInline
                    className="w-full object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#DC843E] text-white">
                      <Play className="h-6 w-6 ml-0.5" />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="overflow-hidden rounded-xl">
                  <img
                    src={item.media_url}
                    alt={item.title}
                    loading="lazy"
                    className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="px-2 pt-3 pb-1">
                <span className="text-[11px] font-medium text-[#DC843E]">
                  {item.category}
                </span>
                <p className="font-display text-lg font-medium text-[#2E262A]">
                  {item.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Fullscreen Lightbox */}
      {activeItem && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2E262A]/90 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <button
            onClick={() => setActiveIndex(null)}
            className="absolute top-5 right-5 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25"
            aria-label="Close viewer"
          >
            <X className="h-6 w-6" />
          </button>

          {filtered.length > 1 && (
            <>
              <button
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + filtered.length) % filtered.length
                  )
                }
                className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/15 p-3 text-white hover:bg-white/25"
                aria-label="Previous photo"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                onClick={() =>
                  setActiveIndex((activeIndex + 1) % filtered.length)
                }
                className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/15 p-3 text-white hover:bg-white/25"
                aria-label="Next photo"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          <div className="max-h-[88vh] max-w-5xl text-center">
            {activeItem.media_type === "video" ? (
              <video
                src={activeItem.media_url}
                controls
                autoPlay
                className="max-h-[78vh] mx-auto rounded-2xl"
              />
            ) : (
              <img
                src={activeItem.media_url}
                alt={activeItem.title}
                className="max-h-[78vh] w-auto mx-auto object-contain rounded-2xl"
              />
            )}
            <p className="mt-4 font-display text-2xl text-white">
              {activeItem.title}
            </p>
            <p className="text-xs font-medium text-[#FCE6CE] mt-1">
              {activeItem.category}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
