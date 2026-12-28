"use client";

import React, { useState } from "react";
import { RotateCw, ShoppingBag } from "lucide-react";
import type { MenuItem } from "@/lib/types";
import { useCart } from "./CartProvider";

export function DishShowcaseRotator({ items }: { items: MenuItem[] }) {
  const { addItem } = useCart();
  const dishes = items.slice(0, 5);
  const [activeIdx, setActiveIdx] = useState(0);

  if (dishes.length === 0) return null;

  const current = dishes[activeIdx];
  const turnNext = () => setActiveIdx((prev) => (prev + 1) % dishes.length);

  return (
    <section className="relative overflow-hidden bg-[#1D1A17] py-20 text-[#F5ECE0]">
      {/* Subtle warm radial glow */}
      <div
        className="pointer-events-none absolute -top-32 right-0 h-[520px] w-[520px] rounded-full opacity-30"
        style={{
          background:
            "radial-gradient(circle, rgba(224,161,46,0.28) 0%, rgba(200,109,45,0.12) 45%, rgba(29,26,23,0) 70%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Editorial Spotlight (matching reference video f_02 / f_04) */}
        <div className="lg:col-span-5 space-y-6">
          <p className="font-script text-2xl text-[#E0A12E]">
            Order For The Table
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-[#F5ECE0]">
            Everything Turns.
            <span className="block text-[#E0A12E] italic font-normal mt-1">
              {current.name}
            </span>
          </h2>
          <p className="text-sm text-[#F5ECE0]/75 leading-relaxed max-w-md">
            {current.description}
          </p>

          <div className="flex items-center gap-6 pt-1">
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#E0A12E]">
                Price
              </p>
              <p className="font-display text-4xl font-semibold text-[#F5ECE0]">
                ₹{current.price}
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                addItem({
                  id: current.id,
                  name: current.name,
                  price: current.price,
                  dietary: current.dietary,
                  image_url: current.image_url,
                })
              }
              className="inline-flex items-center gap-2 rounded-full bg-[#F5ECE0] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#26221E] hover:bg-white transition"
            >
              <ShoppingBag className="h-4 w-4" />
              Order This Plate
            </button>

            <button
              type="button"
              onClick={turnNext}
              className="inline-flex items-center gap-2 rounded-full border border-[#E0A12E]/50 px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#F5ECE0] hover:border-[#E0A12E] hover:bg-[#26221E] transition"
            >
              <RotateCw className="h-3.5 w-3.5 text-[#E0A12E]" />
              Turn
            </button>
          </div>

          {/* Plate Selector Dots */}
          <div className="flex items-center gap-2 pt-3">
            {dishes.map((d, i) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setActiveIdx(i)}
                aria-label={`Select ${d.name}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === activeIdx
                    ? "w-8 bg-[#E0A12E]"
                    : "w-2 bg-[#F5ECE0]/25 hover:bg-[#F5ECE0]/50"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Right Rotating Wooden/Charcoal Tasting Board */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center overflow-hidden py-2">
          <div className="relative flex h-[270px] w-[270px] sm:h-[430px] sm:w-[430px] items-center justify-center rounded-full border border-[#E0A12E]/30 bg-gradient-to-br from-[#2C2722] via-[#26221E] to-[#1D1A17] p-5 sm:p-6 shadow-[0_30px_90px_rgba(0,0,0,0.5)]">
            {/* Inner ring */}
            <div className="absolute inset-4 rounded-full border border-[#E0A12E]/20" />

            {/* Center Active Dish */}
            <div
              key={current.id}
              className="relative z-10 h-44 w-44 sm:h-64 sm:w-64 overflow-hidden rounded-full border-4 border-[#F5ECE0] shadow-2xl transition-all duration-500 animate-[plateReveal_0.45s_ease-out]"
            >
              <img
                src={current.image_url}
                alt={current.name}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Orbiting Thumbnail Plates */}
            {dishes.map((d, i) => {
              const angle = ((i - activeIdx) * (360 / dishes.length) - 90) * (Math.PI / 180);
              const radius = 165;
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;
              const isCurrent = i === activeIdx;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setActiveIdx(i)}
                  style={{
                    transform: `translate(${x}px, ${y}px) scale(${isCurrent ? 1.1 : 0.88})`,
                  }}
                  className={`hidden sm:block absolute h-16 w-16 overflow-hidden rounded-full border-2 transition-all duration-500 ${
                    isCurrent
                      ? "border-[#E0A12E] opacity-0 pointer-events-none"
                      : "border-[#F5ECE0]/70 opacity-85 hover:opacity-100 hover:border-[#E0A12E]"
                  }`}
                  aria-label={`View ${d.name}`}
                >
                  <img
                    src={d.image_url}
                    alt={d.name}
                    className="h-full w-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
