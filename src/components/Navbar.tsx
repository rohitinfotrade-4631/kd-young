"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Coffee, Menu, Search, ShoppingBag, X } from "lucide-react";
import { useCart } from "./CartProvider";

export function Navbar({
  businessName = "KD YOUNG",
  whatsappNumber = "919888572828",
}: {
  businessName?: string;
  whatsappNumber?: string;
}) {
  const router = useRouter();
  const { totalItems, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "/menu", label: "Menu" },
    { href: "/#combos", label: "Offers" },
    { href: "/gallery", label: "Gallery" },
    { href: "/#reviews", label: "Reviews" },
    { href: "/#visit", label: "Visit Us" },
  ];

  const cleanWa = whatsappNumber.replace(/[^0-9]/g, "");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      router.push(`/menu?q=${encodeURIComponent(searchTerm.trim())}`);
    } else {
      router.push("/menu");
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-[#FFFDFB]/92 backdrop-blur-md shadow-[0_6px_30px_rgba(46,38,42,0.06)] py-3.5"
            : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Left Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#6E696C] hover:text-[#DC843E] transition"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-[#2E262A] hover:text-[#DC843E]"
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>

          {/* Center Editorial Wordmark */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="font-display text-2xl sm:text-[26px] font-semibold tracking-[0.06em] text-[#2E262A] flex items-center gap-1.5">
              <span>KD Y</span>
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#DC843E] text-white">
                <Coffee className="h-3.5 w-3.5" />
              </span>
              <span>UNG</span>
            </span>
          </Link>

          {/* Right Underline Search + Bag */}
          <div className="flex items-center gap-5">
            <form
              onSubmit={handleSearch}
              className="hidden md:flex items-center border-b border-[#8C8589]/70 pb-1 focus-within:border-[#DC843E] transition"
            >
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search"
                className="w-28 lg:w-36 bg-transparent text-xs text-[#2E262A] placeholder:text-[#A09B9E] focus:outline-none"
              />
              <button
                type="submit"
                className="text-[#6E696C] hover:text-[#DC843E]"
                aria-label="Search menu"
              >
                <Search className="h-3.5 w-3.5" />
              </button>
            </form>

            <button
              onClick={openCart}
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#F7F5F4] text-[#2E262A] hover:bg-[#FCE6CE] transition"
              aria-label="Open order cart"
            >
              <ShoppingBag className="h-4 w-4" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#DC843E] px-1 text-[11px] font-bold text-white shadow-sm">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#FFFDFB] border-t border-[#FCE6CE] px-6 py-5 space-y-3 shadow-xl">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-medium text-[#2E262A] hover:text-[#DC843E]"
            >
              Home
            </Link>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block py-2 text-sm font-medium text-[#2E262A] hover:text-[#DC843E]"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-xs font-semibold text-[#DC843E]"
            >
              Owner Admin Portal
            </Link>
          </div>
        )}
      </header>

      {/* Sticky Mobile Ordering Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-30 flex items-center justify-between border-t border-[#FCE6CE] bg-[#FFFDFB]/95 px-4 py-2.5 backdrop-blur-md lg:hidden shadow-[0_-8px_24px_rgba(46,38,42,0.06)]">
        <Link
          href="/menu"
          className="text-xs font-semibold text-[#2E262A]"
        >
          Explore Menu
        </Link>
        <div className="flex items-center gap-2">
          <a
            href={`https://wa.me/${cleanWa}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-[#DC843E] px-3.5 py-1.5 text-[11px] font-semibold text-[#DC843E]"
          >
            WhatsApp
          </a>
          <button
            onClick={openCart}
            className="rounded-full bg-[#DC843E] px-4 py-1.5 text-[11px] font-semibold text-white"
          >
            Bag ({totalItems})
          </button>
        </div>
      </div>
    </>
  );
}
