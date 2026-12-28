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
    <div className="space-y-9">
      {/* Mocha & Cream Search, Dietary Indicator & Category Tabs Panel */}
      <div className="rounded-[24px] bg-[#FFFDF9] p-5 sm:p-7 shadow-[0_18px_45px_rgba(46,30,23,0.06)] border border-[#E0A12E]/25 space-y-6">
        <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#C86D2D]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search dishes, burgers, pizzas, shakes, chaap..."
              className="w-full rounded-full border border-[#E0A12E]/35 bg-[#FAF6F0] pl-11 pr-10 py-3 text-sm text-[#26221E] placeholder:text-[#5E564F]/65 focus:border-[#C86D2D] focus:bg-white focus:ring-2 focus:ring-[#E0A12E]/25 focus:outline-none transition"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#5E564F] hover:bg-[#F5ECE0] hover:text-[#26221E]"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center rounded-full bg-[#F5ECE0] p-1 border border-[#E0A12E]/25">
              <button
                type="button"
                onClick={() => setDietaryFilter("all")}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  dietaryFilter === "all"
                    ? "bg-[#26221E] text-[#F5ECE0] shadow-xs"
                    : "text-[#5E564F] hover:text-[#26221E]"
                }`}
              >
                All
              </button>
              <button
                type="button"
                onClick={() => setDietaryFilter("veg")}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  dietaryFilter === "veg"
                    ? "bg-emerald-700 text-white shadow-xs"
                    : "text-[#5E564F] hover:text-[#26221E]"
                }`}
              >
                <span className="inline-flex h-3 w-3 items-center justify-center rounded-[2px] border border-current">
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                </span>
                Veg
              </button>
              <button
                type="button"
                onClick={() => setDietaryFilter("non-veg")}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  dietaryFilter === "non-veg"
                    ? "bg-red-700 text-white shadow-xs"
                    : "text-[#5E564F] hover:text-[#26221E]"
                }`}
              >
                <span className="inline-flex h-3 w-3 items-center justify-center rounded-[2px] border border-current">
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                </span>
                Non-Veg
              </button>
            </div>

            <button
              type="button"
              onClick={() => setOnlyBestsellers((b) => !b)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition ${
                onlyBestsellers
                  ? "border-[#C86D2D] bg-[#C86D2D] text-[#F5ECE0] shadow-xs"
                  : "border-[#E0A12E]/40 bg-[#FAF6F0] text-[#5E564F] hover:border-[#C86D2D] hover:text-[#26221E]"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 text-[#E0A12E]" />
              Best Sellers
            </button>
          </div>
        </div>

        <div className="border-t border-[#E0A12E]/20 pt-5 flex flex-col gap-3">
          <div className="flex items-center justify-between text-xs text-[#5E564F]">
            <span className="font-semibold uppercase tracking-[0.18em] text-[#C86D2D]">
              Categories
            </span>
            <span>
              Showing <strong className="text-[#26221E]">{filtered.length}</strong>{" "}
              {filtered.length === 1 ? "dish" : "dishes"}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCat("all")}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                selectedCat === "all"
                  ? "bg-[#26221E] text-[#F5ECE0] shadow-sm"
                  : "bg-[#F5ECE0] text-[#5E564F] hover:bg-[#E0A12E]/30 hover:text-[#26221E]"
              }`}
            >
              All ({items.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCat(cat.slug)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  selectedCat === cat.slug
                    ? "bg-[#26221E] text-[#F5ECE0] shadow-sm"
                    : "bg-[#F5ECE0] text-[#5E564F] hover:bg-[#E0A12E]/30 hover:text-[#26221E]"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl bg-[#FFFDF9] p-12 text-center border border-[#E0A12E]/25">
          <p className="font-display text-2xl text-[#26221E]">
            No dishes match your filter
          </p>
          <button
            onClick={() => {
              setSelectedCat("all");
              setDietaryFilter("all");
              setOnlyBestsellers(false);
              setQuery("");
            }}
            className="mt-4 rounded-full bg-[#26221E] px-6 py-2.5 text-xs font-semibold text-[#F5ECE0]"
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1D1A17]/65 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-2xl overflow-hidden rounded-[28px] bg-[#FAF6F0] shadow-2xl grid grid-cols-1 sm:grid-cols-2 border border-[#E0A12E]/35">
            <button
              onClick={() => setDetailItem(null)}
              className="absolute top-4 right-4 z-10 rounded-full bg-white/90 p-2 text-[#26221E] shadow-sm hover:bg-white"
              aria-label="Close product details"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="aspect-square sm:aspect-auto bg-[#F5ECE0]">
              <img
                src={detailItem.image_url}
                alt={detailItem.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-7 flex flex-col justify-between space-y-4">
              <div>
                <p className="font-script text-xl text-[#C86D2D]">
                  {detailItem.category_name}
                </p>
                <h3 className="font-display text-3xl font-medium text-[#26221E] mt-1">
                  {detailItem.name}
                </h3>
                <p className="mt-3 text-sm text-[#5E564F] leading-relaxed">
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
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#26221E]">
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
                                  ? "bg-[#26221E] text-[#F5ECE0]"
                                  : "bg-[#F5ECE0] text-[#5E564F]"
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
              <div className="border-t border-[#E0A12E]/25 pt-4 flex items-center justify-between gap-4">
                <span className="font-display text-3xl font-semibold text-[#C86D2D]">
                  ₹{(detailSize ? detailSize.price : detailItem.price).toFixed(0)}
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
                  className="rounded-full bg-[#26221E] px-6 py-3 text-xs font-semibold text-[#F5ECE0] hover:bg-[#C86D2D] transition"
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
