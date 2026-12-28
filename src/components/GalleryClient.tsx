"use client";

import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, Play, X } from "lucide-react";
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
                ? "bg-[#2E1E17] text-[#F7EFE5] shadow-sm"
                : "bg-[#FFFDF9] text-[#6E5D53] border border-[#C49E76]/25 hover:bg-[#F7EFE5] hover:text-[#2E1E17]"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Balanced Uniform Grid (Zero empty column gaps) */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl bg-[#FFFDF9] border border-[#C49E76]/25 p-12 text-center text-sm text-[#6E5D53]">
          No media in this category yet. Upload photos or videos from the Admin
          Dashboard.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => setActiveIndex(idx)}
              className="card-luxury group overflow-hidden p-3.5 cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#F7EFE5]">
                {item.media_type === "video" ? (
                  <>
                    <video
                      src={item.media_url}
                      muted
                      playsInline
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-[#1E130E]/35">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#C49E76] text-[#1E130E] shadow-lg">
                        <Play className="h-6 w-6 ml-0.5" />
                      </div>
                    </div>
                  </>
                ) : (
                  <img
                    src={item.media_url}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                )}

                <span className="absolute top-3 left-3 rounded-full bg-[#FFFDF9]/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#73503C] shadow-xs">
                  {item.category}
                </span>

                <span className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#1E130E]/75 text-[#F7EFE5] opacity-0 group-hover:opacity-100 transition">
                  <Expand className="h-3.5 w-3.5" />
                </span>
              </div>

              <div className="px-1.5 pt-3.5 pb-1">
                <p className="font-display text-xl font-medium text-[#2E1E17] group-hover:text-[#73503C] transition line-clamp-1">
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E130E]/92 p-4 backdrop-blur-xs"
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
                className="max-h-[78vh] w-auto mx-auto object-contain rounded-2xl border border-[#C49E76]/40"
              />
            )}
            <p className="mt-4 font-display text-2xl text-[#F7EFE5]">
              {activeItem.title}
            </p>
            <p className="text-xs font-medium text-[#C49E76] mt-1">
              {activeItem.category}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
