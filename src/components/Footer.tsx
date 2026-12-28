import React from "react";
import Link from "next/link";
import { Camera, Coffee, MapPin, MessageCircle, Phone } from "lucide-react";
import type { SiteSettings } from "@/lib/types";

export function Footer({ settings }: { settings: SiteSettings }) {
  const cleanWa = settings.whatsapp_number.replace(/[^0-9]/g, "");

  return (
    <footer className="bg-gradient-to-b from-[#FFFDFB] via-[#FFFDFB] to-[#FDEEE0] text-[#2E262A] pt-16 pb-20 lg:pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2">
              <span className="font-display text-2xl font-semibold tracking-[0.06em] text-[#2E262A] flex items-center gap-1.5">
                <span>KD Y</span>
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#DC843E] text-white">
                  <Coffee className="h-3.5 w-3.5" />
                </span>
                <span>UNG</span>
              </span>
            </Link>
            <p className="text-sm text-[#6E696C] leading-relaxed max-w-xs">
              Food for the soul, crafted fresh in Nihal Singh Wala. Warm yellow
              seating, artisan coffee &amp; memorable flavors.
            </p>
          </div>

          {/* Main Menu */}
          <div>
            <h4 className="text-sm font-semibold text-[#2E262A] mb-4">
              Main Menu
            </h4>
            <ul className="space-y-2.5 text-sm text-[#6E696C]">
              <li>
                <Link href="/menu" className="hover:text-[#DC843E] transition">
                  Full Digital Menu
                </Link>
              </li>
              <li>
                <Link
                  href="/#combos"
                  className="hover:text-[#DC843E] transition"
                >
                  Special Combos
                </Link>
              </li>
              <li>
                <Link
                  href="/menu?category=gym-lover-food"
                  className="hover:text-[#DC843E] transition"
                >
                  Gym Lover Food
                </Link>
              </li>
              <li>
                <Link
                  href="/menu?category=desserts-bakery"
                  className="hover:text-[#DC843E] transition"
                >
                  Cakes &amp; Bakery
                </Link>
              </li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h4 className="text-sm font-semibold text-[#2E262A] mb-4">
              Information
            </h4>
            <ul className="space-y-2.5 text-sm text-[#6E696C]">
              <li>
                <Link href="/gallery" className="hover:text-[#DC843E] transition">
                  Restaurant Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/#reviews"
                  className="hover:text-[#DC843E] transition"
                >
                  Guest Reviews ({settings.rating}★)
                </Link>
              </li>
              <li>
                <Link href="/#visit" className="hover:text-[#DC843E] transition">
                  Book a Table / Enquiry
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-[#DC843E] transition">
                  Owner Admin CMS
                </Link>
              </li>
            </ul>
          </div>

          {/* Address */}
          <div>
            <h4 className="text-sm font-semibold text-[#2E262A] mb-4">
              Address
            </h4>
            <div className="space-y-2.5 text-sm text-[#6E696C]">
              <p className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-[#DC843E] mt-0.5 shrink-0" />
                <span>{settings.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#DC843E] shrink-0" />
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                  className="hover:text-[#DC843E]"
                >
                  {settings.phone}
                </a>
              </p>
              <p className="text-xs text-[#6E696C] pt-1">
                {settings.opening_hours}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar matching Dribbble Footer */}
        <div className="mt-14 pt-6 border-t border-[#2E262A]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <a
              href={`https://wa.me/${cleanWa}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#DC843E] text-white hover:bg-[#C97330] transition"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
            <a
              href={settings.instagram_url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FCE6CE] text-[#DC843E] hover:bg-[#DC843E] hover:text-white transition"
            >
              <Camera className="h-4 w-4" />
            </a>
            <a
              href={settings.google_maps_url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Google Maps"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FCE6CE] text-[#DC843E] hover:bg-[#DC843E] hover:text-white transition"
            >
              <MapPin className="h-4 w-4" />
            </a>
          </div>

          <p className="text-xs text-[#6E696C] text-center">
            © {new Date().getFullYear()} {settings.business_name}. All rights
            reserved.
          </p>

          <div className="flex items-center gap-2 text-[11px] font-semibold text-[#6E696C]">
            <span className="rounded-full bg-white/80 px-3 py-1 shadow-xs">
              Dine-In
            </span>
            <span className="rounded-full bg-white/80 px-3 py-1 shadow-xs">
              Pickup
            </span>
            <span className="rounded-full bg-white/80 px-3 py-1 shadow-xs">
              Delivery
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
