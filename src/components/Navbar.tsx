"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowLeft,
  BadgePercent,
  CalendarCheck,
  Home,
  Image as ImageIcon,
  Phone,
  ShieldCheck,
  ShoppingBag,
  Star,
  UtensilsCrossed,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useCart } from "./CartProvider";

export function Navbar({
  businessName = "KD YOUNG",
  whatsappNumber = "919888572828",
  phone = "+91 98885 72828",
}: {
  businessName?: string;
  whatsappNumber?: string;
  phone?: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { totalItems, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home", icon: Home },
    { href: "/menu", label: "Menu", icon: UtensilsCrossed },
    { href: "/offers", label: "Offers", icon: BadgePercent, badge: "Hot" },
    { href: "/gallery", label: "Gallery", icon: ImageIcon },
    { href: "/reviews", label: "Reviews", icon: Star },
    { href: "/contact", label: "Contact", icon: Phone },
  ];

  const isHome = pathname === "/";
  const cleanWa = whatsappNumber.replace(/[^0-9]/g, "");
  const cleanPhone = phone.replace(/\s+/g, "");

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-[#FAF6F0]/95 backdrop-blur-md border-b border-[#E0A12E]/25 shadow-[0_6px_25px_rgba(35,27,22,0.06)] py-2.5"
            : "bg-[#FAF6F0]/90 backdrop-blur-xs py-3"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Left: Mobile Back button on sub-pages + Brand Logo */}
          <div className="flex items-center gap-2 shrink-0">
            {!isHome && (
              <button
                type="button"
                onClick={() => router.back()}
                className="lg:hidden inline-flex items-center gap-1 rounded-full border border-[#E0A12E]/45 bg-[#FFFDF9] px-3 py-1.5 text-xs font-semibold text-[#231B16] hover:bg-[#F5ECE0] transition"
                aria-label="Go back"
              >
                <ArrowLeft className="h-3.5 w-3.5 text-[#C86D2D]" />
                <span>Back</span>
              </button>
            )}
            <Link href="/" className="shrink-0">
              <BrandLogo businessName={businessName} variant="light" />
            </Link>
          </div>

          {/* Center Pill Navigation Bar (Desktop) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1 rounded-full bg-[#FFFDF9]/95 border border-[#E0A12E]/25 p-1.5 shadow-[0_8px_28px_rgba(35,27,22,0.06)]"
          >
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? "bg-[#C86D2D] text-[#FFFDF9] shadow-sm"
                      : "text-[#5E564F] hover:bg-[#F5ECE0] hover:text-[#231B16]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className="absolute -top-2 right-1.5 rounded-full bg-[#C86D2D] px-1.5 py-0.5 text-[9px] font-bold leading-none text-[#FFFDF9] shadow-xs ring-2 ring-[#FFFDF9]">
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Pills */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={`https://wa.me/${cleanWa}?text=${encodeURIComponent(
                "Hello KD Young Cafe & Restaurant, I would like to reserve a table or place an order."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#C86D2D] px-4 lg:px-5 py-2.5 text-xs font-semibold text-[#FFFDF9] shadow-sm hover:bg-[#A9561D] transition"
            >
              <CalendarCheck className="h-3.5 w-3.5 text-[#FFFDF9]" />
              <span>Order &amp; Reserve</span>
            </a>

            <button
              onClick={openCart}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#E0A12E]/40 bg-[#FFFDF9] text-[#231B16] hover:bg-[#F5ECE0] transition"
              aria-label="Open order cart"
            >
              <ShoppingBag className="h-4 w-4 text-[#C86D2D]" />
              <span className="absolute -top-1 -right-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C86D2D] px-1 text-[10px] font-bold text-[#FFFDF9] shadow-xs">
                {totalItems}
              </span>
            </button>

            <a
              href={`tel:${cleanPhone}`}
              aria-label="Call KD Young"
              className="hidden sm:flex h-10 w-10 items-center justify-center rounded-full border border-[#E0A12E]/40 bg-[#FFFDF9] text-[#231B16] hover:bg-[#F5ECE0] transition"
            >
              <Phone className="h-4 w-4 text-[#C86D2D]" />
            </a>
          </div>
        </div>
      </header>

      {/* Mobile Always-Visible Floating Right Icon Rail (Home Page Only, Content Unblurred) */}
      {isHome && (
        <aside
          aria-label="Mobile Quick Navigation"
          className="fixed right-2 top-1/2 -translate-y-1/2 z-30 lg:hidden flex flex-col items-center gap-2 rounded-full bg-[#FFFDF9]/92 backdrop-blur-md border border-[#E0A12E]/35 p-1.5 shadow-[0_12px_32px_rgba(35,27,22,0.14)]"
        >
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-label={link.label}
                className={`group/icon relative flex h-9 w-9 items-center justify-center rounded-full transition-all ${
                  isActive
                    ? "bg-[#C86D2D] text-[#FFFDF9] shadow-sm"
                    : "bg-[#F5ECE0]/85 text-[#231B16] hover:bg-[#C86D2D] hover:text-[#FFFDF9]"
                }`}
              >
                <Icon className="h-4 w-4" />
                {link.badge && (
                  <span className="absolute -top-1 -right-1 rounded-full bg-[#E0A12E] px-1 py-0.2 text-[7px] font-bold text-[#1D1A17]">
                    {link.badge}
                  </span>
                )}
                {/* Floating Label Tooltip on Hover / Focus */}
                <span className="pointer-events-none absolute right-full mr-2.5 whitespace-nowrap rounded-full bg-[#26221E] px-3 py-1 text-[11px] font-semibold text-[#FAF6F0] opacity-0 translate-x-1 group-hover/icon:opacity-100 group-hover/icon:translate-x-0 group-focus-visible/icon:opacity-100 transition-all shadow-md">
                  {link.label}
                </span>
              </Link>
            );
          })}

          <div className="h-px w-5 bg-[#E0A12E]/30 my-0.5" />

          <Link
            href="/admin"
            aria-label="Admin CMS"
            className="group/icon relative flex h-9 w-9 items-center justify-center rounded-full bg-[#26221E] text-[#FAF6F0] hover:bg-[#C86D2D] transition-all"
          >
            <ShieldCheck className="h-4 w-4" />
            <span className="pointer-events-none absolute right-full mr-2.5 whitespace-nowrap rounded-full bg-[#26221E] px-3 py-1 text-[11px] font-semibold text-[#FAF6F0] opacity-0 translate-x-1 group-hover/icon:opacity-100 group-hover/icon:translate-x-0 transition-all shadow-md">
              Admin CMS
            </span>
          </Link>
        </aside>
      )}

      {/* Sticky Mobile Ordering Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-30 flex items-center justify-between border-t border-[#E0A12E]/30 bg-[#FAF6F0]/95 px-4 py-2.5 backdrop-blur-md lg:hidden shadow-[0_-8px_24px_rgba(35,27,22,0.08)]">
        <Link href="/menu" className="text-xs font-semibold text-[#231B16]">
          Explore Menu
        </Link>
        <div className="flex items-center gap-2">
          <a
            href={`https://wa.me/${cleanWa}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-[#C86D2D] px-3.5 py-1.5 text-[11px] font-semibold text-[#C86D2D]"
          >
            WhatsApp
          </a>
          <button
            onClick={openCart}
            className="rounded-full bg-[#C86D2D] px-4 py-1.5 text-[11px] font-semibold text-[#FFFDF9]"
          >
            Order ({totalItems})
          </button>
        </div>
      </div>
    </>
  );
}
