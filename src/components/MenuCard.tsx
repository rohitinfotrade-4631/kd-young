"use client";

import React, { useState } from "react";
import { ShoppingBag, Sparkles } from "lucide-react";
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
    <article className="card-luxury flex flex-col p-5">
      {/* Top Image Frame */}
      <div
        className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#FDEEE0]/40 cursor-pointer"
        onClick={() => onSelect?.(item)}
      >
        <img
          src={item.image_url}
          alt={item.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
        />

        {/* Veg / Non-Veg pill */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-semibold shadow-xs">
          <span
            className={`inline-block h-2 w-2 rounded-full ${
              item.dietary === "veg" ? "bg-emerald-600" : "bg-red-600"
            }`}
          />
          <span
            className={
              item.dietary === "veg" ? "text-emerald-800" : "text-red-800"
            }
          >
            {item.dietary === "veg" ? "Veg" : "Non-Veg"}
          </span>
        </div>

        {(item.badge || item.is_bestseller === 1) && (
          <div className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-[#DC843E] px-3 py-1 text-[10px] font-semibold text-white shadow-xs">
            <Sparkles className="h-3 w-3" />
            {item.badge || "Best Seller"}
          </div>
        )}
      </div>

      {/* Bottom Editorial Details */}
      <div className="flex flex-1 flex-col pt-5">
        <span className="text-[11px] font-medium text-[#DC843E]">
          {item.category_name}
        </span>

        <h3
          onClick={() => onSelect?.(item)}
          className="font-display text-2xl font-medium text-[#2E262A] leading-snug mt-1 cursor-pointer hover:text-[#DC843E] transition"
        >
          {item.name}
        </h3>

        <p className="mt-2 text-sm text-[#6E696C] line-clamp-2 leading-relaxed">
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
                    ? "bg-[#362B31] text-white"
                    : "bg-[#F7F5F4] text-[#6E696C] hover:bg-[#FCE6CE] hover:text-[#2E262A]"
                }`}
              >
                {sz.label}
              </button>
            ))}
          </div>
        )}

        {/* Bottom Split Row: Orange Price Left + Circular Bag Button Right */}
        <div className="mt-auto pt-5 flex items-center justify-between">
          <span className="text-lg font-semibold text-[#DC843E]">
            ₹{activePrice.toFixed(2)}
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
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F7F5F4] text-[#2E262A] hover:bg-[#DC843E] hover:text-white transition"
            aria-label={`Add ${item.name} to order`}
          >
            <ShoppingBag className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
