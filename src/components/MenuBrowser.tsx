"use client";

import React, { useMemo, useState } from "react";
import { Search, Sparkles, X } from "lucide-react";
import type { Category, MenuItem, MenuSize } from "@/lib/types";
import { MenuCard } from "./MenuCard";
import { useCart } from "./CartProvider";

export function MenuBrowser({
  categories,
  items,
  initialCategory = "all",
  initialQuery = "",
}: {
  categories: Category[];
  items: MenuItem[];
  initialCategory?: string;
  initialQuery?: string;
}) {
  const { addItem } = useCart();
  const [selectedCat, setSelectedCat] = useState(initialCategory);
  const [dietaryFilter, setDietaryFilter] = useState<"all" | "veg" | "non-veg">(
    "all"
  );
  const [onlyBestsellers, setOnlyBestsellers] = useState(false);
  const [query, setQuery] = useState(initialQuery);
  const [detailItem, setDetailItem] = useState<MenuItem | null>(null);
  const [detailSize, setDetailSize] = useState<MenuSize | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (selectedCat !== "all" && item.category_slug !== selectedCat)
        return false;
      if (dietaryFilter !== "all" && item.dietary !== dietaryFilter)
        return false;
      if (onlyBestsellers && item.is_bestseller !== 1) return false;
      if (
        q &&
        !item.name.toLowerCase().includes(q) &&
        !item.description.toLowerCase().includes(q) &&
        !(item.category_name || "").toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [items, selectedCat, dietaryFilter, onlyBestsellers, query]);

  const openDetail = (item: MenuItem) => {
    setDetailItem(item);
    try {
      const parsed = JSON.parse(item.sizes_json || "[]") as MenuSize[];
      setDetailSize(parsed.length > 0 ? parsed[0] : null);
    } catch {
      setDetailSize(null);
    }
  };

  return (
    <div className="space-y-8">
      {/* Search & Filter Controls */}
      <div className="rounded-3xl bg-white p-6 shadow-[0_18px_45px_rgba(46,38,42,0.055)] space-y-5">
        <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6E696C]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search burgers, tandoori pizza, Oreo shake, chaap, air-fried bowl..."
              className="w-full rounded-full bg-[#F7F5F4] pl-11 pr-4 py-3 text-sm text-[#2E262A] placeholder:text-[#A09B9E] focus:bg-white focus:ring-2 focus:ring-[#DC843E]/40 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: "all", label: "All" },
                { id: "veg", label: "Veg Only" },
                { id: "non-veg", label: "Non-Veg" },
              ] as const
            ).map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setDietaryFilter(d.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  dietaryFilter === d.id
                    ? "bg-[#362B31] text-white"
                    : "bg-[#F7F5F4] text-[#6E696C] hover:bg-[#FCE6CE] hover:text-[#2E262A]"
                }`}
              >
                {d.label}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setOnlyBestsellers((b) => !b)}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                onlyBestsellers
                  ? "bg-[#DC843E] text-white"
                  : "bg-[#F7F5F4] text-[#6E696C] hover:bg-[#FCE6CE] hover:text-[#2E262A]"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              Best Sellers
            </button>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setSelectedCat("all")}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
              selectedCat === "all"
                ? "bg-[#DC843E] text-white"
                : "bg-[#F7F5F4] text-[#6E696C] hover:bg-[#FCE6CE] hover:text-[#2E262A]"
            }`}
          >
            All Categories ({items.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCat(cat.slug)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
                selectedCat === cat.slug
                  ? "bg-[#DC843E] text-white"
                  : "bg-[#F7F5F4] text-[#6E696C] hover:bg-[#FCE6CE] hover:text-[#2E262A]"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl bg-white p-12 text-center shadow-[0_18px_45px_rgba(46,38,42,0.055)]">
          <p className="font-display text-2xl text-[#2E262A]">
            No dishes match your filter
          </p>
          <button
            onClick={() => {
              setSelectedCat("all");
              setDietaryFilter("all");
              setOnlyBestsellers(false);
              setQuery("");
            }}
            className="mt-4 rounded-full bg-[#DC843E] px-6 py-2.5 text-xs font-semibold text-white"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((item) => (
            <MenuCard key={item.id} item={item} onSelect={openDetail} />
          ))}
        </div>
      )}

      {/* Product Detail Modal */}
      {detailItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2E262A]/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-2xl overflow-hidden rounded-[28px] bg-[#FFFDFB] shadow-2xl grid grid-cols-1 sm:grid-cols-2">
            <button
              onClick={() => setDetailItem(null)}
              className="absolute top-4 right-4 z-10 rounded-full bg-white/90 p-2 text-[#2E262A] shadow-sm hover:bg-white"
              aria-label="Close product details"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="aspect-square sm:aspect-auto bg-[#FDEEE0]/50">
              <img
                src={detailItem.image_url}
                alt={detailItem.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-7 flex flex-col justify-between space-y-4">
              <div>
                <p className="font-script text-xl text-[#DC843E]">
                  {detailItem.category_name}
                </p>
                <h3 className="font-display text-3xl font-medium text-[#2E262A] mt-1">
                  {detailItem.name}
                </h3>
                <p className="mt-3 text-sm text-[#6E696C] leading-relaxed">
                  {detailItem.description}
                </p>
                {(() => {
                  try {
                    const parsed = JSON.parse(
                      detailItem.sizes_json || "[]"
                    ) as MenuSize[];
                    if (parsed.length <= 1) return null;
                    return (
                      <div className="mt-4 space-y-2">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#2E262A]">
                          Choose Size / Option
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {parsed.map((sz) => (
                            <button
                              key={sz.label}
                              type="button"
                              onClick={() => setDetailSize(sz)}
                              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                                detailSize?.label === sz.label
                                  ? "bg-[#362B31] text-white"
                                  : "bg-[#F7F5F4] text-[#6E696C]"
                              }`}
                            >
                              {sz.label} — ₹{sz.price}
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  } catch {
                    return null;
                  }
                })()}
              </div>
              <div className="border-t border-[#2E262A]/10 pt-4 flex items-center justify-between gap-4">
                <span className="text-2xl font-semibold text-[#DC843E]">
                  ₹{(detailSize ? detailSize.price : detailItem.price).toFixed(2)}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    addItem({
                      id: detailItem.id,
                      name: detailItem.name,
                      size: detailSize?.label,
                      price: detailSize ? detailSize.price : detailItem.price,
                      dietary: detailItem.dietary,
                      image_url: detailItem.image_url,
                    });
                    setDetailItem(null);
                  }}
                  className="rounded-full bg-[#DC843E] px-6 py-3 text-xs font-semibold text-white hover:bg-[#C97330] transition"
                >
                  Add to Order
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
