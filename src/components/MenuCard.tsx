"use client";

import React, { useState } from "react";
import { Plus, ShoppingBag, Sparkles } from "lucide-react";
import type { MenuItem, MenuSize } from "@/lib/types";
import { useCart } from "./CartProvider";

export function MenuCard({
  item,
  onSelect,
}: {
  item: MenuItem;
  onSelect?: (item: MenuItem) => void;
}) {
  const { addItem } = useCart();
  let sizes: MenuSize[] = [];
  try {
    sizes = JSON.parse(item.sizes_json || "[]") as MenuSize[];
  } catch {
    sizes = [];
  }
  const [selectedSize, setSelectedSize] = useState<MenuSize | null>(
    sizes.length > 0 ? sizes[0] : null
  );

  const activePrice = selectedSize ? selectedSize.price : item.price;

  return (
    <article className="card-luxury group flex flex-col p-4 sm:p-5">
      {/* Top Image Frame with Smooth Hover Reveal */}
      <div
        className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#F5ECE0] cursor-pointer"
        onClick={() => onSelect?.(item)}
      >
        <img
          src={item.image_url}
          alt={item.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1D1A17]/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* FSSAI-style Veg / Non-Veg indicator pill */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-[#FFFDF9]/95 backdrop-blur-xs px-2.5 py-1 text-[10px] font-semibold shadow-xs">
          <span
            className={`inline-flex h-3 w-3 items-center justify-center rounded-[2px] border ${
              item.dietary === "veg" ? "border-emerald-700" : "border-red-700"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                item.dietary === "veg" ? "bg-emerald-700" : "bg-red-700"
              }`}
            />
          </span>
          <span
            className={
              item.dietary === "veg" ? "text-emerald-800" : "text-red-800"
            }
          >
            {item.dietary === "veg" ? "Veg" : "Non-Veg"}
          </span>
        </div>

        {(item.badge || item.is_bestseller === 1) && (
          <div className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-[#26221E]/92 backdrop-blur-xs px-3 py-1 text-[10px] font-semibold text-[#F5ECE0] shadow-xs">
            <Sparkles className="h-2.5 w-2.5 text-[#E0A12E]" />
            {item.badge || "Best Seller"}
          </div>
        )}
      </div>

      {/* Bottom Editorial Details */}
      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C86D2D]">
            {item.category_name}
          </span>
        </div>

        <h3
          onClick={() => onSelect?.(item)}
          className="font-display text-2xl font-medium text-[#231B16] leading-snug mt-1 cursor-pointer group-hover:text-[#C86D2D] transition"
        >
          {item.name}
        </h3>

        <p className="mt-2 text-sm text-[#5E534B] line-clamp-2 leading-relaxed">
          {item.description}
        </p>

        {sizes.length > 1 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {sizes.map((sz) => (
              <button
                key={sz.label}
                type="button"
                onClick={() => setSelectedSize(sz)}
                className={`rounded-full px-3 py-1 text-[11px] font-medium transition ${
                  selectedSize?.label === sz.label
                    ? "bg-[#231B16] text-[#FAF6F0]"
                    : "bg-[#F4EBDD] text-[#5E534B] hover:bg-[#D99B26]/25 hover:text-[#231B16]"
                }`}
              >
                {sz.label}
              </button>
            ))}
          </div>
        )}

        {/* Bottom Split Row: Terracotta Amber Price Left + Interactive Add Pill Right */}
        <div className="mt-auto pt-5 flex items-center justify-between border-t border-[#D99B26]/15">
          <span className="font-display text-2xl font-semibold text-[#C86D2D]">
            ₹{activePrice.toFixed(0)}
          </span>
          <button
            type="button"
            onClick={() =>
              addItem({
                id: item.id,
                name: item.name,
                size: selectedSize?.label,
                price: activePrice,
                dietary: item.dietary,
                image_url: item.image_url,
              })
            }
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F4EBDD] px-4 py-2 text-xs font-semibold text-[#231B16] hover:bg-[#C86D2D] hover:text-[#FFFDF9] transition"
            aria-label={`Add ${item.name} to order`}
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add</span>
            <ShoppingBag className="h-3.5 w-3.5 ml-0.5 text-[#C86D2D] group-hover:text-current" />
          </button>
        </div>
      </div>
    </article>
  );
}
