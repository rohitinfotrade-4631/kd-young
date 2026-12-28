"use client";

import React from "react";
import { ShoppingBag } from "lucide-react";
import { useCart } from "./CartProvider";

export function OfferAddButton({
  id,
  title,
  price,
  imageUrl,
}: {
  id: number;
  title: string;
  price: number;
  imageUrl: string;
}) {
  const { addItem } = useCart();
  return (
    <button
      type="button"
      onClick={() =>
        addItem({
          id: 9000 + id,
          name: title,
          size: "Combo Offer",
          price,
          dietary: "veg",
          image_url: imageUrl,
        })
      }
      className="inline-flex items-center gap-2 rounded-full bg-[#2E1E17] px-5 py-2.5 text-xs font-semibold text-[#F7EFE5] shadow-sm hover:bg-[#73503C] transition"
    >
      <ShoppingBag className="h-3.5 w-3.5 text-[#C49E76]" />
      Order Combo
    </button>
  );
}
