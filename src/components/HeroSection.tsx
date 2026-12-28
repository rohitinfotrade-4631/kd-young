"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, MapPin, MessageCircle, Pause, Play } from "lucide-react";
import type { SiteSettings } from "@/lib/types";

export function HeroSection({ settings }: { settings: SiteSettings }) {
  const [paused, setPaused] = useState(false);
  const cleanWa = settings.whatsapp_number.replace(/[^0-9]/g, "");

  return (
    <section className="relative overflow-hidden bg-[#FFFDFB] pt-24 pb-8 lg:pt-28 lg:pb-10">
      {/* Soft Asymmetric Radial Peach-Cream Spotlight */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-[620px] w-[620px] rounded-full peach-radial-glow" />
      <div className="pointer-events-none absolute top-40 -left-32 h-[360px] w-[360px] rounded-full peach-radial-glow opacity-55" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Editorial Column (~48%) */}
          <div className="lg:col-span-6 space-y-6">
            <p className="font-script text-2xl sm:text-3xl text-[#DC843E]">
              KD Young Cafe &amp; Restaurant
            </p>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-[64px] font-medium text-[#2E262A] leading-[1.1] tracking-[-0.015em]">
              Good Food.{" "}
              <span className="inline-flex align-middle mx-1 h-10 w-10 sm:h-12 sm:w-12 rounded-full overflow-hidden border-2 border-[#FCE6CE] shadow-sm">
                <img
                  src="/images/real/oreo-shakes.jpg"
                  alt="Signature Shake"
                  className="h-full w-full object-cover"
                />
              </span>
              Great Moments.
              <span className="block text-[#DC843E] italic font-normal mt-1">
                Unforgettable Experiences.
              </span>
            </h1>

            <p className="max-w-lg text-base text-[#6E696C] leading-relaxed">
              {settings.hero_subheadline}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#DC843E] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_rgba(220,132,62,0.3)] hover:bg-[#C97330] transition"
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
                className="inline-flex items-center gap-2 rounded-full bg-[#F7F5F4] px-6 py-3.5 text-sm font-semibold text-[#2E262A] hover:bg-[#FCE6CE] transition"
              >
                <MessageCircle className="h-4 w-4 text-[#DC843E]" />
                Order on WhatsApp
              </a>

              <a
                href="#visit"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6E696C] hover:text-[#DC843E] transition px-2"
              >
                <MapPin className="h-4 w-4 text-[#DC843E]" />
                Visit Our Cafe
              </a>
            </div>

            <div className="pt-3 flex items-center gap-4 text-xs text-[#6E696C]">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDEEE0] px-3.5 py-1.5 font-semibold text-[#2E262A]">
                ★ {settings.rating} ({settings.review_count} Google Reviews)
              </span>
              <span>Nihal Singh Wala · {settings.opening_hours}</span>
            </div>
          </div>

          {/* Right Real Restaurant Visual Showcase (~52%) */}
          <div className="lg:col-span-6 relative">
            <div className={`relative mx-auto max-w-lg hero-float ${paused ? "paused" : ""}`}>
              <div className="overflow-hidden rounded-[28px] shadow-[0_28px_70px_rgba(46,38,42,0.14)] bg-white p-2.5">
                {settings.hero_media_type === "video" ? (
                  <video
                    src={settings.hero_media_url}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="h-[420px] sm:h-[470px] w-full rounded-[22px] object-cover"
                  />
                ) : (
                  <img
                    src={
                      settings.hero_media_url ||
                      "/images/real/interior-seating.jpg"
                    }
                    alt="KD Young Cafe & Restaurant Yellow Seating and Golden Partitions"
                    fetchPriority="high"
                    className="h-[420px] sm:h-[470px] w-full rounded-[22px] object-cover"
                  />
                )}
              </div>

              {/* Overlapping Real Exterior Card */}
              <div className="hidden sm:block absolute -bottom-4 -left-6 w-40 rounded-2xl bg-white p-2 shadow-[0_20px_45px_rgba(46,38,42,0.14)]">
                <img
                  src="/images/real/exterior-facade.jpg"
                  alt="KD Young Cafe Exterior"
                  className="h-28 w-full rounded-xl object-cover"
                />
                <p className="mt-2 px-1 text-[11px] font-semibold text-[#2E262A] truncate">
                  Guru Gobind Colony
                </p>
              </div>

              {/* Overlapping Real Sizzler Card */}
              <div className="hidden sm:block absolute -top-5 -right-5 w-36 rounded-2xl bg-white p-2 shadow-[0_20px_45px_rgba(46,38,42,0.14)]">
                <img
                  src="/images/real/cheesy-sizzler.jpg"
                  alt="Cheesy Sizzler"
                  className="h-24 w-full rounded-xl object-cover"
                />
                <p className="mt-1.5 px-1 text-[11px] font-semibold text-[#DC843E]">
                  Freshly Served
                </p>
              </div>

              {/* Accessible Motion Toggle */}
              {settings.hero_media_type !== "video" && (
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  className="absolute bottom-5 right-5 inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-medium text-[#2E262A] shadow-sm hover:bg-white transition"
                  aria-label={paused ? "Play float animation" : "Pause float animation"}
                >
                  {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
                  {paused ? "Play" : "Pause"}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Center Circular Rotating Scroll Cue */}
        <div className="mt-4 flex justify-center">
          <a
            href="#welcome"
            aria-label="Scroll to explore"
            className="relative flex h-20 w-20 items-center justify-center group"
          >
            <svg
              viewBox="0 0 100 100"
              className="h-20 w-20 spin-slow text-[#6E696C]"
            >
              <defs>
                <path
                  id="circleTextPath"
                  d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                />
              </defs>
              <text
                fontSize="8.5"
                fontWeight="600"
                letterSpacing="2.2"
                fill="currentColor"
              >
                <textPath href="#circleTextPath">
                  EXPLORE KD YOUNG • FRESH FOOD •
                </textPath>
              </text>
            </svg>
            <span className="absolute flex h-11 w-11 items-center justify-center rounded-full bg-[#362B31] text-white shadow-md group-hover:bg-[#DC843E] transition">
              <ArrowDown className="h-4 w-4" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
