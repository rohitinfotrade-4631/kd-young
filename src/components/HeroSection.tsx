"use client";

import React from "react";
import Link from "next/link";
import {
  Armchair,
  ArrowRight,
  Coffee,
  MessageCircle,
  Star,
  UtensilsCrossed,
} from "lucide-react";
import type { SiteSettings } from "@/lib/types";

export function HeroSection({ settings }: { settings: SiteSettings }) {
  const cleanWa = settings.whatsapp_number.replace(/[^0-9]/g, "");

  const pillars = [
    { icon: UtensilsCrossed, label: "Delicious Cuisine" },
    { icon: Coffee, label: "Refreshing Drinks" },
    { icon: Armchair, label: "Cozy Ambience" },
    { icon: Star, label: "Memorable Moments" },
  ];

  return (
    <section className="relative bg-[#FAF6F0] pt-16">
      {/* Full-Bleed Blended Hero Banner */}
      <div className="relative min-h-[560px] lg:min-h-[640px] flex items-center overflow-hidden bg-[#F4EBDD]">
        {/* Right/Full-bleed Real Restaurant Media (crisp & vibrant on the right) */}
        <div className="absolute inset-0 lg:left-[30%]">
          {settings.hero_media_type === "video" ? (
            <video
              src={settings.hero_media_url}
              autoPlay
              loop
              muted
              playsInline
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <img
              src={
                settings.hero_media_url || "/images/real/interior-seating.jpg"
              }
              alt="KD Young Cafe & Restaurant Interior"
              fetchPriority="high"
              className="h-full w-full object-cover object-[60%_center] contrast-[1.03] saturate-[1.06]"
            />
          )}
          {/* Tight Left-Edge Warm Cream Feather Only */}
          <div
            className="hidden lg:block absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #F4EBDD 0%, rgba(244,235,221,0.92) 14%, rgba(244,235,221,0.45) 30%, rgba(244,235,221,0) 48%)",
            }}
          />
          {/* Mobile readability overlay */}
          <div className="absolute inset-0 bg-[#F4EBDD]/78 lg:hidden" />
        </div>

        {/* Subtle Botanical Line-Art Left Margin Accent */}
        <svg
          viewBox="0 0 120 220"
          className="pointer-events-none hidden lg:block absolute left-0 bottom-8 h-48 w-28 text-[#C86D2D]/18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M10 210 C 30 150, 45 90, 80 20" />
          <path d="M40 135 C 20 120, 12 100, 26 88 C 40 98, 45 118, 40 135 Z" />
          <path d="M55 95 C 78 90, 92 72, 82 58 C 66 64, 58 80, 55 95 Z" />
          <path d="M28 175 C 52 172, 68 158, 60 144 C 42 148, 32 162, 28 175 Z" />
        </svg>

        {/* Left Editorial Text Stack */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="max-w-lg space-y-4">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C86D2D]">
              <span className="h-px w-7 bg-[#D99B26]" />
              <span>Good Food · Great Moments</span>
              <span className="h-px w-7 bg-[#D99B26]" />
            </div>

            <div className="space-y-1">
              <h1 className="font-display text-5xl sm:text-6xl lg:text-[60px] font-semibold text-[#231B16] leading-[1.03] tracking-[-0.02em]">
                Welcome to
                <span className="block mt-0.5">
                  KD Young
                  <svg
                    viewBox="0 0 36 32"
                    className="inline-block ml-2.5 h-7 w-7 text-[#C86D2D] -mt-2"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <path d="M18 28 C18 28 4 19 4 10 C4 5.5 7.5 3 11.5 3 C14.5 3 17 5 18 7.5 C19 5 21.5 3 24.5 3 C28.5 3 32 5.5 32 10 C32 19 18 28 18 28 Z" />
                  </svg>
                </span>
              </h1>
              <p className="font-script text-3xl sm:text-[38px] text-[#C86D2D] leading-tight">
                Cafe &amp; Restaurant
              </p>
            </div>

            <p className="text-base sm:text-lg font-semibold text-[#231B16] tracking-tight pt-1">
              Sip. Dine. Unwind.
            </p>

            <p className="max-w-md text-sm sm:text-[15px] text-[#5E534B] leading-relaxed">
              {settings.hero_subheadline}
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-3">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 rounded-full bg-[#C86D2D] px-7 py-3.5 text-xs font-semibold text-[#FFFDF9] shadow-[0_12px_28px_rgba(200,109,45,0.28)] hover:bg-[#A9561D] transition"
              >
                Explore Our Menu
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href={`https://wa.me/${cleanWa}?text=${encodeURIComponent(
                  "Hello KD Young Cafe & Restaurant, I would like to place an order."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#D99B26]/50 bg-[#FFFDF9]/95 px-5 py-3.5 text-xs font-semibold text-[#231B16] hover:bg-[#F4EBDD] transition"
              >
                <MessageCircle className="h-4 w-4 text-[#C86D2D]" />
                Order on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Floating 4-Pillar Feature Strip Overlapping Bottom of Hero */}
      <div className="relative z-20 mx-auto max-w-5xl px-4 sm:px-6 -mt-9">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#D99B26]/25 rounded-2xl bg-[#FFFDF9] border border-[#D99B26]/30 shadow-[0_18px_45px_rgba(35,27,22,0.09)]">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center justify-center gap-3 px-4 py-4 sm:py-5"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F4EBDD] text-[#C86D2D] shrink-0">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="text-xs sm:text-sm font-medium text-[#231B16] leading-tight">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
