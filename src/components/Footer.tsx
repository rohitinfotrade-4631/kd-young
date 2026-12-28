import React from "react";
import Link from "next/link";
import { Camera, Clock, MapPin, MessageCircle, Phone, Star } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import type { SiteSettings } from "@/lib/types";

export function Footer({ settings }: { settings: SiteSettings }) {
  const cleanWa = settings.whatsapp_number.replace(/[^0-9]/g, "");

  return (
    <footer className="bg-[#18120E] text-[#FAF6F0] pt-16 pb-20 lg:pb-12 border-t border-[#D99B26]/25">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <BrandLogo businessName={settings.business_name} variant="dark" />
            </Link>
            <p className="text-sm text-[#F5ECE0]/70 leading-relaxed max-w-xs">
              Warm yellow seating, artisan coffee, freshly baked cakes &amp;
              unforgettable hospitality in Nihal Singh Wala.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E0A12E]/35 bg-[#26221E] px-3.5 py-1.5 text-xs">
              <Star className="h-3.5 w-3.5 fill-[#E0A12E] text-[#E0A12E]" />
              <span className="font-semibold text-[#E0A12E]">{settings.rating}</span>
              <span className="text-[#F5ECE0]/75">
                ({settings.review_count} Google Reviews)
              </span>
            </div>
          </div>

          {/* Main Menu */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E0A12E] mb-4">
              Main Menu
            </h4>
            <ul className="space-y-2.5 text-sm text-[#F5ECE0]/75">
              <li>
                <Link href="/menu" className="hover:text-[#E0A12E] transition">
                  Full Digital Menu
                </Link>
              </li>
              <li>
                <Link href="/offers" className="hover:text-[#E0A12E] transition">
                  Special Combos
                </Link>
              </li>
              <li>
                <Link
                  href="/menu?category=gym-lover-food"
                  className="hover:text-[#E0A12E] transition"
                >
                  Gym Lover Food
                </Link>
              </li>
              <li>
                <Link
                  href="/menu?category=desserts-bakery"
                  className="hover:text-[#E0A12E] transition"
                >
                  Cakes &amp; Bakery
                </Link>
              </li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E0A12E] mb-4">
              Information
            </h4>
            <ul className="space-y-2.5 text-sm text-[#F5ECE0]/75">
              <li>
                <Link href="/gallery" className="hover:text-[#E0A12E] transition">
                  Restaurant Gallery
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="hover:text-[#E0A12E] transition">
                  Guest Reviews ({settings.rating}★)
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#E0A12E] transition">
                  Book a Table / Enquiry
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-[#E0A12E] transition">
                  Owner Admin CMS
                </Link>
              </li>
            </ul>
          </div>

          {/* Address */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E0A12E] mb-4">
              Visit Us
            </h4>
            <div className="space-y-2.5 text-sm text-[#F5ECE0]/75">
              <p className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-[#E0A12E] mt-0.5 shrink-0" />
                <span>{settings.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#E0A12E] shrink-0" />
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                  className="hover:text-[#E0A12E]"
                >
                  {settings.phone}
                </a>
              </p>
              <p className="flex items-center gap-2 text-xs text-[#F5ECE0]/65 pt-1">
                <Clock className="h-3.5 w-3.5 text-[#E0A12E] shrink-0" />
                {settings.opening_hours}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-6 border-t border-[#F5ECE0]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <a
              href={`https://wa.me/${cleanWa}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5ECE0] text-[#26221E] hover:bg-white transition"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
            <a
              href={settings.instagram_url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#26221E] border border-[#E0A12E]/35 text-[#F5ECE0] hover:bg-[#F5ECE0] hover:text-[#26221E] transition"
            >
              <Camera className="h-4 w-4" />
            </a>
            <a
              href={settings.google_maps_url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Google Maps"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#26221E] border border-[#E0A12E]/35 text-[#F5ECE0] hover:bg-[#F5ECE0] hover:text-[#26221E] transition"
            >
              <MapPin className="h-4 w-4" />
            </a>
          </div>

          <p className="text-xs text-[#F5ECE0]/60 text-center">
            © {new Date().getFullYear()} {settings.business_name}. All rights
            reserved.
          </p>

          <div className="flex items-center gap-2 text-[11px] font-medium text-[#E0A12E]">
            <span className="rounded-full border border-[#E0A12E]/30 px-3 py-1">
              Dine-In
            </span>
            <span className="rounded-full border border-[#E0A12E]/30 px-3 py-1">
              Pickup
            </span>
            <span className="rounded-full border border-[#E0A12E]/30 px-3 py-1">
              Delivery
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
