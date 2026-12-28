import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Coffee,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Star,
  Utensils,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { MenuCard } from "@/components/MenuCard";
import { OfferAddButton } from "@/components/OfferAddButton";
import { EnquiryForm } from "@/components/EnquiryForm";
import {
  getCategories,
  getGalleryItems,
  getMenuItems,
  getOffers,
  getReviews,
  getSiteSettings,
} from "@/lib/db";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const settings = getSiteSettings();
  const categories = getCategories(true);
  const allItems = getMenuItems(true);
  const featuredItems = allItems.filter((i) => i.is_featured === 1).slice(0, 6);
  const beverageItems = allItems
    .filter(
      (i) =>
        i.category_slug === "beverages" ||
        i.category_slug === "desserts-bakery"
    )
    .slice(0, 3);
  const offers = getOffers(true);
  const gallery = getGalleryItems().slice(0, 6);
  const reviews = getReviews(true);
  const cleanWa = settings.whatsapp_number.replace(/[^0-9]/g, "");

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDFB]">
      <Navbar
        businessName={settings.business_name}
        whatsappNumber={settings.whatsapp_number}
      />

      {/* 1. Cinematic Editorial Hero */}
      <HeroSection settings={settings} />

      {/* 2. Welcome to KD Young (50/50 Asymmetrical Split with Peach Glow) */}
      <section id="welcome" className="relative pt-8 pb-16 overflow-hidden bg-[#FFFDFB]">
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-[460px] w-[460px] rounded-full peach-radial-glow" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Real Photos Collage */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="rounded-3xl bg-white p-2 shadow-[0_18px_45px_rgba(46,38,42,0.08)]">
                <img
                  src="/images/real/exterior-facade.jpg"
                  alt="KD Young Cafe & Restaurant Exterior Signage"
                  className="w-full h-64 object-cover rounded-2xl"
                />
              </div>
              <div className="rounded-3xl bg-white p-2 shadow-[0_18px_45px_rgba(46,38,42,0.08)]">
                <img
                  src="/images/real/cakes-closeup.jpg"
                  alt="Fresh Celebration Cakes at KD Young"
                  className="w-full h-44 object-cover rounded-2xl"
                />
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="rounded-3xl bg-white p-2 shadow-[0_18px_45px_rgba(46,38,42,0.08)]">
                <img
                  src="/images/real/interior-seating.jpg"
                  alt="Yellow Leather Booths and Golden Partitions at KD Young"
                  className="w-full h-60 object-cover rounded-2xl"
                />
              </div>
              <div className="rounded-3xl bg-white p-2 shadow-[0_18px_45px_rgba(46,38,42,0.08)]">
                <img
                  src="/images/real/oreo-shakes.jpg"
                  alt="Signature Oreo Cream Shakes"
                  className="w-full h-48 object-cover rounded-2xl"
                />
              </div>
            </div>
          </div>

          {/* Right Editorial Story */}
          <div className="lg:col-span-6 space-y-6">
            <p className="font-script text-2xl sm:text-3xl text-[#DC843E]">
              About us
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#2E262A] leading-[1.15]">
              {settings.welcome_title}
            </h2>
            <p className="text-base text-[#6E696C] leading-relaxed">
              {settings.welcome_description}
            </p>

            <div className="grid grid-cols-3 gap-4 py-4">
              <div className="rounded-2xl bg-[#FDEEE0]/60 p-4 text-center">
                <p className="font-display text-3xl font-semibold text-[#DC843E]">
                  {settings.rating}★
                </p>
                <p className="text-xs text-[#6E696C] mt-1">Google Rating</p>
              </div>
              <div className="rounded-2xl bg-[#FDEEE0]/60 p-4 text-center">
                <p className="font-display text-3xl font-semibold text-[#2E262A]">
                  11
                </p>
                <p className="text-xs text-[#6E696C] mt-1">Categories</p>
              </div>
              <div className="rounded-2xl bg-[#FDEEE0]/60 p-4 text-center">
                <p className="font-display text-3xl font-semibold text-[#2E262A]">
                  Fresh
                </p>
                <p className="text-xs text-[#6E696C] mt-1">Made to Order</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/menu"
                className="inline-flex items-center gap-3 group"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#DC843E] text-white shadow-md group-hover:bg-[#C97330] transition">
                  <ArrowRight className="h-4 w-4" />
                </span>
                <span className="text-sm font-semibold text-[#2E262A] group-hover:text-[#DC843E] transition">
                  Explore More Menu
                </span>
              </Link>
              <Link
                href="/gallery"
                className="rounded-full bg-[#F7F5F4] px-6 py-3 text-xs font-semibold text-[#2E262A] hover:bg-[#FCE6CE] transition"
              >
                Inside Our Cafe
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Signature Dishes (3-Column Borderless Cards) */}
      <section className="py-20 bg-[#FFFDFB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="font-script text-2xl text-[#DC843E]">
              Chef&apos;s Selection
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#2E262A] mt-1">
              Popular Dishes
            </h2>
            <p className="mt-3 text-sm text-[#6E696C]">
              Handpicked guest favorites crafted fresh in our Nihal Singh Wala
              kitchen.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredItems.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 rounded-full bg-[#DC843E] px-8 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_rgba(220,132,62,0.28)] hover:bg-[#C97330] transition"
            >
              View Full Digital Menu
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Explore Our Menu Categories */}
      <section className="relative py-20 overflow-hidden bg-[#FFFDFB]">
        <div className="pointer-events-none absolute top-0 right-0 h-[480px] w-[480px] rounded-full peach-radial-glow opacity-75" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="font-script text-2xl text-[#DC843E]">
                Crafted for Every Craving
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#2E262A] mt-1">
                Explore Our Menu
              </h2>
            </div>
            <Link
              href="/menu"
              className="text-sm font-semibold text-[#DC843E] hover:underline"
            >
              Browse All 11 Categories →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/menu?category=${cat.slug}`}
                className="card-luxury p-6 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FDEEE0] text-[#DC843E] mb-4 group-hover:bg-[#DC843E] group-hover:text-white transition">
                    <Utensils className="h-4 w-4" />
                  </div>
                  <h3 className="font-display text-xl font-medium text-[#2E262A] group-hover:text-[#DC843E] transition">
                    {cat.name}
                  </h3>
                  <p className="mt-2 text-xs text-[#6E696C] leading-relaxed">
                    {cat.description}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#DC843E]">
                  Explore <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Restaurant Interior & Ambience (Reversed 50/50 Split) */}
      <section className="py-20 bg-[#FFFDFB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <p className="font-script text-2xl text-[#DC843E]">
              Newly Styled Ambience
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#2E262A] leading-tight">
              Yellow Booths, Golden Partitions &amp; Geometric Art
            </h2>
            <p className="text-sm text-[#6E696C] leading-relaxed">
              Designed for warm conversations, family dinners, and celebratory
              evenings in Nihal Singh Wala. Our signature mustard-yellow leather
              seating, golden wooden dividers, and vibrant geometric wall mural
              create an unmistakable dining atmosphere.
            </p>
            <div className="pt-2">
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 rounded-full bg-[#DC843E] px-7 py-3.5 text-xs font-semibold text-white shadow-sm hover:bg-[#C97330] transition"
              >
                View Full Gallery
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 gap-5">
            <div className="rounded-3xl bg-white p-2.5 shadow-[0_18px_45px_rgba(46,38,42,0.08)]">
              <img
                src="/images/real/interior-seating.jpg"
                alt="KD Young Yellow Leather Seating and Geometric Wall"
                className="w-full h-80 object-cover rounded-2xl"
              />
            </div>
            <div className="rounded-3xl bg-white p-2.5 shadow-[0_18px_45px_rgba(46,38,42,0.08)] mt-6">
              <img
                src="/images/real/exterior-arch.jpg"
                alt="KD Young Cafe Entrance Arch"
                className="w-full h-80 object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Special Food Combos */}
      <section id="combos" className="relative py-20 overflow-hidden bg-[#FFFDFB]">
        <div className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 h-[500px] w-[700px] rounded-full peach-radial-glow opacity-65" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="font-script text-2xl text-[#DC843E]">
              Curated Value Deals
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#2E262A] mt-1">
              Special Food Combos
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {offers.map((offer) => (
              <div key={offer.id} className="card-luxury flex flex-col p-5">
                <div className="relative h-56 overflow-hidden rounded-2xl">
                  <img
                    src={offer.image_url}
                    alt={offer.title}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-[#DC843E] px-3.5 py-1 text-[11px] font-semibold text-white shadow-xs">
                    {offer.badge || "Special Offer"}
                  </span>
                </div>
                <div className="flex-1 pt-5 flex flex-col justify-between space-y-4">
                  <div>
                    <p className="text-xs font-medium text-[#DC843E]">
                      {offer.subtitle}
                    </p>
                    <h3 className="font-display text-2xl font-medium text-[#2E262A] mt-1">
                      {offer.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#6E696C]">
                      {offer.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-3">
                    <div>
                      <span className="text-2xl font-semibold text-[#DC843E]">
                        ₹{offer.offer_price}
                      </span>
                      {offer.original_price > offer.offer_price && (
                        <span className="ml-2 text-sm line-through text-[#6E696C]/60">
                          ₹{offer.original_price}
                        </span>
                      )}
                    </div>
                    <OfferAddButton
                      id={offer.id}
                      title={offer.title}
                      price={offer.offer_price}
                      imageUrl={offer.image_url}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Coffee, Shakes & Celebration Cakes */}
      <section className="py-20 bg-[#FFFDFB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="font-script text-2xl text-[#DC843E] flex items-center gap-2">
                <Coffee className="h-5 w-5" />
                Cafe &amp; Bakery Bar
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#2E262A] mt-1">
                Coffee, Shakes &amp; Celebration Cakes
              </h2>
            </div>
            <Link
              href="/menu?category=beverages"
              className="text-sm font-semibold text-[#DC843E] hover:underline"
            >
              See All Beverages &amp; Desserts →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {beverageItems.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. Customer Reviews */}
      <section id="reviews" className="py-20 bg-[#FFFDFB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="font-script text-2xl text-[#DC843E]">
                Guest Stories
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#2E262A] mt-1">
                Loved Across Nihal Singh Wala
              </h2>
            </div>
            <a
              href={settings.google_maps_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#FDEEE0] px-5 py-2.5 text-xs font-semibold text-[#2E262A] hover:bg-[#FCE6CE] transition"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#DC843E]" />
              {settings.rating} ★ ({settings.review_count} Google Reviews)
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {reviews.map((rev) => (
              <article
                key={rev.id}
                className="card-luxury flex flex-col justify-between p-6"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-4 w-4 fill-[#DC843E] text-[#DC843E]"
                        />
                      ))}
                    </div>
                    <span className="rounded-full bg-[#F7F5F4] px-3 py-1 text-[11px] font-medium text-[#6E696C]">
                      {rev.order_type || "Google Review"}
                    </span>
                  </div>
                  <p className="text-sm text-[#6E696C] leading-relaxed">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                </div>
                <div className="mt-5 border-t border-[#2E262A]/8 pt-4 flex items-center justify-between">
                  <div>
                    <p className="font-display text-lg font-medium text-[#2E262A]">
                      {rev.author_name}
                    </p>
                    <p className="text-xs text-[#6E696C]">
                      {rev.relative_date}
                      {rev.price_per_person ? ` · ${rev.price_per_person}` : ""}
                    </p>
                  </div>
                  <a
                    href={rev.source_url || settings.google_maps_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-[#DC843E] hover:underline"
                  >
                    Google
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Gallery Preview */}
      <section className="py-16 bg-[#FFFDFB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="font-script text-2xl text-[#DC843E]">
                Real Moments
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#2E262A] mt-1">
                Inside KD Young
              </h2>
            </div>
            <Link
              href="/gallery"
              className="text-sm font-semibold text-[#DC843E] hover:underline"
            >
              Open Full Gallery →
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {gallery.map((g) => (
              <Link
                key={g.id}
                href="/gallery"
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-white p-2 shadow-[0_14px_35px_rgba(46,38,42,0.06)]"
              >
                <div className="h-full w-full overflow-hidden rounded-xl">
                  <img
                    src={g.media_url}
                    alt={g.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Signature Dark Plum Floating Banner (#362B31) + Location & Visit Us */}
      <section id="visit" className="py-20 bg-[#FFFDFB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          {/* High-Contrast Rounded #362B31 Feature Card (matching Dribbble Newsletter CTA) */}
          <div className="relative rounded-[28px] bg-[#362B31] px-6 py-12 sm:px-12 lg:px-16 text-white shadow-[0_28px_65px_rgba(54,43,49,0.22)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 relative">
                <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10">
                  <img
                    src="/images/real/cakes-display.jpg"
                    alt="KD Young Celebration Cakes & Cafe Counter"
                    className="h-64 sm:h-72 w-full object-cover"
                  />
                </div>
              </div>
              <div className="lg:col-span-7 space-y-4">
                <p className="font-script text-2xl text-[#DC843E]">
                  Visit or Order Fresh
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-medium leading-tight">
                  Dine-In, Pickup or Order Direct on WhatsApp
                </h2>
                <p className="text-sm text-white/75 max-w-xl leading-relaxed">
                  {settings.address} · Open {settings.opening_hours}
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href={`https://wa.me/${cleanWa}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#DC843E] px-7 py-3.5 text-xs font-semibold text-white hover:bg-[#C97330] transition"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Order on WhatsApp
                  </a>
                  <a
                    href={settings.google_maps_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-3.5 text-xs font-semibold text-white hover:bg-white/20 transition"
                  >
                    <MapPin className="h-4 w-4 text-[#DC843E]" />
                    Get Directions
                  </a>
                  <a
                    href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-3.5 text-xs font-semibold text-white hover:bg-white/20 transition"
                  >
                    <Phone className="h-4 w-4 text-[#DC843E]" />
                    {settings.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Map & Table Enquiry Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 card-luxury p-7 space-y-5">
              <div>
                <p className="font-script text-2xl text-[#DC843E]">
                  Table &amp; Party Enquiry
                </p>
                <h3 className="font-display text-3xl font-medium text-[#2E262A] mt-1">
                  Reserve Your Moment
                </h3>
              </div>
              <div className="space-y-2 text-xs text-[#6E696C]">
                <p className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[#DC843E]" />
                  {settings.opening_hours}
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#DC843E]" />
                  {settings.address}
                </p>
              </div>
              <EnquiryForm />
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="rounded-3xl bg-white p-2.5 shadow-[0_18px_45px_rgba(46,38,42,0.06)]">
                <iframe
                  title="KD Young Cafe & Restaurant Google Map"
                  src="https://maps.google.com/maps?q=KD+YOUNG+CAFE+%26+RESTAURANT+Nihal+Singh+Wala+Punjab&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  className="h-[420px] w-full rounded-2xl border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Warm Peach-Gradient Footer */}
      <Footer settings={settings} />
    </div>
  );
}
