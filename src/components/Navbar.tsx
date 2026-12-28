"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Coffee, Menu, MessageCircle, ShoppingBag, X } from "lucide-react";
import { useCart } from "./CartProvider";

export function Navbar({
  businessName = "KD YOUNG",
  whatsappNumber = "919888572828",
}: {
  businessName?: string;
  whatsappNumber?: string;
}) {
  const pathname = usePathname();
  const { totalItems, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/menu", label: "Menu" },
    { href: "/offers", label: "Offers" },
    { href: "/gallery", label: "Gallery" },
    { href: "/reviews", label: "Reviews" },
    { href: "/contact", label: "Contact" },
  ];

  const cleanWa = whatsappNumber.replace(/[^0-9]/g, "");

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-[#F7EFE5]/95 backdrop-blur-md border-b border-[#C49E76]/30 shadow-[0_6px_25px_rgba(46,30,23,0.06)] py-3"
            : "bg-[#F7EFE5]/85 backdrop-blur-xs py-3.5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Left Brand Logo (matching example image) */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#6B442E]/10 text-[#6B442E] group-hover:bg-[#6B442E] group-hover:text-[#F7EFE5] transition">
              <Coffee className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#2E1E17] leading-none">
                {businessName.includes("KD YOUNG") ? "KD Young" : businessName}
              </p>
              <p className="text-[9px] uppercase tracking-[0.26em] text-[#73503C] mt-0.5">
                — Cafe &amp; Restaurant —
              </p>
            </div>
          </Link>

          {/* Center Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-1 text-sm font-medium transition ${
                    isActive
                      ? "text-[#2E1E17] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#6B442E]"
                      : "text-[#6E5D53] hover:text-[#2E1E17]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Pills + Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <a
              href={`https://wa.me/${cleanWa}?text=${encodeURIComponent(
                "Hello KD Young Cafe & Restaurant, I would like to reserve a table or place an order."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#6B442E] px-5 py-2.5 text-xs font-semibold text-[#F7EFE5] shadow-sm hover:bg-[#2E1E17] transition"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#F7EFE5]" />
              Order / Reserve
            </a>

            <button
              onClick={openCart}
              className="relative inline-flex items-center gap-1.5 rounded-full border border-[#C49E76]/60 bg-[#FFFDF9] px-3.5 py-2 text-xs font-semibold text-[#2E1E17] hover:bg-[#F7EFE5] transition"
              aria-label="Open order cart"
            >
              <ShoppingBag className="h-4 w-4 text-[#6B442E]" />
              {totalItems > 0 && (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#6B442E] px-1.5 text-[11px] font-bold text-[#F7EFE5]">
                  {totalItems}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-[#2E1E17] hover:text-[#6B442E]"
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#F7EFE5] border-t border-[#C49E76]/30 px-6 py-5 space-y-3 shadow-xl">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block py-2 text-sm font-medium text-[#2E1E17] hover:text-[#6B442E]"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-xs font-semibold text-[#6B442E]"
            >
              Owner Admin Portal
            </Link>
          </div>
        )}
      </header>

      {/* Sticky Mobile Ordering Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-30 flex items-center justify-between border-t border-[#C49E76]/35 bg-[#F7EFE5]/95 px-4 py-2.5 backdrop-blur-md lg:hidden shadow-[0_-8px_24px_rgba(46,30,23,0.08)]">
        <Link href="/menu" className="text-xs font-semibold text-[#2E1E17]">
          Explore Menu
        </Link>
        <div className="flex items-center gap-2">
          <a
            href={`https://wa.me/${cleanWa}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-[#6B442E] px-3.5 py-1.5 text-[11px] font-semibold text-[#6B442E]"
          >
            WhatsApp
          </a>
          <button
            onClick={openCart}
            className="rounded-full bg-[#6B442E] px-4 py-1.5 text-[11px] font-semibold text-[#F7EFE5]"
          >
            Order ({totalItems})
          </button>
        </div>
      </div>
    </>
  );
}
