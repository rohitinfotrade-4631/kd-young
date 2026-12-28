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
import { DishShowcaseRotator } from "@/components/DishShowcaseRotator";
import { ScrollReveal } from "@/components/ScrollReveal";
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
    <div className="min-h-screen flex flex-col bg-[#FAF6F0]">
      <Navbar
        businessName={settings.business_name}
        whatsappNumber={settings.whatsapp_number}
      />

      {/* 1. Cinematic Editorial Hero */}
      <HeroSection settings={settings} />

      {/* 2. Welcome to KD Young & Our Menu Editorial Split (matching example bottom section) */}
      <section
        id="welcome"
        className="relative pt-14 pb-16 overflow-hidden bg-[#FAF6F0]"
      >
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-[460px] w-[460px] rounded-full mocha-radial-glow" />
        <ScrollReveal className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Real Photos Collage */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="rounded-3xl bg-[#FFFDF9] p-2 shadow-[0_18px_45px_rgba(46,30,23,0.08)] border border-[#E0A12E]/25">
                <img
                  src="/images/real/exterior-facade.jpg"
                  alt="KD Young Cafe & Restaurant Exterior Signage"
                  className="w-full h-64 object-cover rounded-2xl"
                />
              </div>
              <div className="rounded-3xl bg-[#FFFDF9] p-2 shadow-[0_18px_45px_rgba(46,30,23,0.08)] border border-[#E0A12E]/25">
                <img
                  src="/images/real/cakes-closeup.jpg"
                  alt="Fresh Celebration Cakes at KD Young"
                  className="w-full h-44 object-cover rounded-2xl"
                />
              </div>
            </div>
            <div className="space-y-4 pt-6">
              <div className="rounded-3xl bg-[#FFFDF9] p-2 shadow-[0_18px_45px_rgba(46,30,23,0.08)] border border-[#E0A12E]/25">
                <img
                  src="/images/real/interior-seating.jpg"
                  alt="Yellow Leather Booths and Golden Partitions at KD Young"
                  className="w-full h-60 object-cover rounded-2xl"
                />
              </div>
              <div className="rounded-3xl bg-[#FFFDF9] p-2 shadow-[0_18px_45px_rgba(46,30,23,0.08)] border border-[#E0A12E]/25">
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
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-[#E0A12E]" />
              <p className="font-script text-2xl sm:text-3xl text-[#C86D2D]">
                Our Story &amp; Menu
              </p>
              <span className="h-px w-10 bg-[#E0A12E]" />
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#26221E] leading-[1.12]">
              {settings.welcome_title}
            </h2>
            <p className="text-base text-[#5E564F] leading-relaxed">
              {settings.welcome_description}
            </p>

            <div className="grid grid-cols-3 gap-4 py-3">
              <div className="rounded-2xl bg-[#F5ECE0] border border-[#E0A12E]/30 p-4 text-center">
                <p className="font-display text-3xl font-semibold text-[#C86D2D]">
                  {settings.rating}★
                </p>
                <p className="text-xs text-[#5E564F] mt-1">Google Rating</p>
              </div>
              <div className="rounded-2xl bg-[#F5ECE0] border border-[#E0A12E]/30 p-4 text-center">
                <p className="font-display text-3xl font-semibold text-[#26221E]">
                  11
                </p>
                <p className="text-xs text-[#5E564F] mt-1">Categories</p>
              </div>
              <div className="rounded-2xl bg-[#F5ECE0] border border-[#E0A12E]/30 p-4 text-center">
                <p className="font-display text-3xl font-semibold text-[#26221E]">
                  Fresh
                </p>
                <p className="text-xs text-[#5E564F] mt-1">Made to Order</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 rounded-full bg-[#C86D2D] px-7 py-3.5 text-xs font-semibold text-[#F5ECE0] shadow-sm hover:bg-[#26221E] transition"
              >
                View Menu
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/gallery"
                className="rounded-full bg-[#F5ECE0] border border-[#E0A12E]/40 px-6 py-3.5 text-xs font-semibold text-[#26221E] hover:bg-[#E0A12E] hover:text-[#1D1A17] transition"
              >
                Inside Our Cafe
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Interactive Rotating Tasting Board (Inspired by Reference Video) */}
      <DishShowcaseRotator items={featuredItems} />

      {/* 3. Featured Signature Dishes */}
      <section className="py-20 bg-[#FAF6F0]">
        <ScrollReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="font-script text-2xl text-[#C86D2D]">
              Chef&apos;s Selection
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#26221E] mt-1">
              Popular Dishes
            </h2>
            <p className="mt-3 text-sm text-[#5E564F]">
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
              className="inline-flex items-center gap-2 rounded-full bg-[#26221E] px-8 py-3.5 text-sm font-semibold text-[#F5ECE0] shadow-[0_14px_30px_rgba(46,30,23,0.2)] hover:bg-[#C86D2D] transition"
            >
              View Full Digital Menu
              <ArrowRight className="h-4 w-4 text-[#E0A12E]" />
            </Link>
          </div>
        </ScrollReveal>
      </section>

      {/* 4. Explore Our Menu Categories */}
      <section className="relative py-20 overflow-hidden bg-[#F5ECE0]/65 border-y border-[#E0A12E]/20">
        <div className="pointer-events-none absolute top-0 right-0 h-[480px] w-[480px] rounded-full mocha-radial-glow opacity-75" />
        <ScrollReveal className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="font-script text-2xl text-[#C86D2D]">
                Crafted for Every Craving
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#26221E] mt-1">
                Explore Our Menu
              </h2>
            </div>
            <Link
              href="/menu"
              className="text-sm font-semibold text-[#C86D2D] hover:underline"
            >
              Browse All 11 Categories →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {categories.map((cat) => {
              const catImageMap: Record<string, string> = {
                burgers: "/images/food/paneer-burger.jpg",
                pizza: "/images/food/tandoori-pizza.jpg",
                "sandwiches-wraps": "/images/real/cheesy-sizzler.jpg",
                "fried-chicken": "/images/food/chicken-wings.jpg",
                "pasta-garlic-bread": "/images/food/alfredo-pasta.jpg",
                "chaap-tandoori": "/images/food/tandoori-chaap.jpg",
                "main-course-dinner": "/images/food/naan-dinner.jpg",
                "snacks-fries": "/images/food/fries.jpg",
                beverages: "/images/real/oreo-shakes.jpg",
                "desserts-bakery": "/images/real/cakes-closeup.jpg",
                "gym-lover-food": "/images/food/gym-bowl.jpg",
              };
              const bgImg = catImageMap[cat.slug] || "/images/food/burger.jpg";
              return (
                <Link
                  key={cat.id}
                  href={`/menu?category=${cat.slug}`}
                  className="group relative overflow-hidden rounded-[20px] border border-[#E0A12E]/35 p-6 min-h-[210px] flex flex-col justify-between shadow-[0_16px_40px_rgba(46,30,23,0.12)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#E0A12E] hover:shadow-[0_26px_55px_rgba(46,30,23,0.22)]"
                >
                  {/* Blurred Category Food Background */}
                  <img
                    src={bgImg}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover blur-[2.5px] scale-110 transition-all duration-700 group-hover:blur-[1px] group-hover:scale-115"
                  />
                  {/* Rich Mocha & Espresso Scrim */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#1D1A17]/82 via-[#26221E]/72 to-[#1D1A17]/88 transition-opacity duration-500 group-hover:opacity-90" />

                  <div className="relative z-10">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5ECE0]/15 backdrop-blur-xs border border-[#E0A12E]/40 text-[#E0A12E] mb-4 group-hover:bg-[#E0A12E] group-hover:text-[#1D1A17] transition">
                      <Utensils className="h-4 w-4" />
                    </div>
                    <h3 className="font-display text-2xl font-medium text-[#F5ECE0] group-hover:text-[#E0A12E] transition">
                      {cat.name}
                    </h3>
                    <p className="mt-2 text-xs text-[#F5ECE0]/80 leading-relaxed">
                      {cat.description}
                    </p>
                  </div>
                  <span className="relative z-10 mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#E0A12E]">
                    Explore <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </ScrollReveal>
      </section>

      {/* 5. Restaurant Interior & Ambience */}
      <section className="py-20 bg-[#FAF6F0]">
        <ScrollReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <p className="font-script text-2xl text-[#C86D2D]">
              Ambience &amp; Design
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#26221E] leading-tight">
              Yellow Booths, Golden Partitions &amp; Geometric Art
            </h2>
            <p className="text-sm text-[#5E564F] leading-relaxed">
              Designed for warm conversations, family dinners, and celebratory
              evenings in Nihal Singh Wala. Our signature mustard-yellow leather
              seating, golden wooden dividers, and vibrant geometric wall mural
              create an unmistakable dining atmosphere.
            </p>
            <div className="pt-2">
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 rounded-full bg-[#26221E] px-7 py-3.5 text-xs font-semibold text-[#F5ECE0] shadow-sm hover:bg-[#C86D2D] transition"
              >
                View Full Gallery
                <ArrowRight className="h-4 w-4 text-[#E0A12E]" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 gap-5">
            <div className="rounded-3xl bg-[#FFFDF9] p-2.5 shadow-[0_18px_45px_rgba(46,30,23,0.08)] border border-[#E0A12E]/25">
              <img
                src="/images/real/interior-seating.jpg"
                alt="KD Young Yellow Leather Seating and Geometric Wall"
                className="w-full h-80 object-cover rounded-2xl"
              />
            </div>
            <div className="rounded-3xl bg-[#FFFDF9] p-2.5 shadow-[0_18px_45px_rgba(46,30,23,0.08)] border border-[#E0A12E]/25 mt-6">
              <img
                src="/images/real/exterior-arch.jpg"
                alt="KD Young Cafe Entrance Arch"
                className="w-full h-80 object-cover rounded-2xl"
              />
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 6. Special Food Combos */}
      <section
        id="combos"
        className="relative py-20 overflow-hidden bg-[#F5ECE0]/60 border-y border-[#E0A12E]/20"
      >
        <ScrollReveal className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="font-script text-2xl text-[#C86D2D]">
              Curated Value Deals
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#26221E] mt-1">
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
                  <span className="absolute top-3 left-3 rounded-full bg-[#26221E] px-3.5 py-1 text-[11px] font-semibold text-[#F5ECE0] shadow-xs">
                    {offer.badge || "Special Offer"}
                  </span>
                </div>
                <div className="flex-1 pt-5 flex flex-col justify-between space-y-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#E0A12E]">
                      {offer.subtitle}
                    </p>
                    <h3 className="font-display text-2xl font-medium text-[#26221E] mt-1">
                      {offer.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#5E564F]">
                      {offer.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-[#E0A12E]/15">
                    <div>
                      <span className="font-display text-2xl font-semibold text-[#C86D2D]">
                        ₹{offer.offer_price}
                      </span>
                      {offer.original_price > offer.offer_price && (
                        <span className="ml-2 text-sm line-through text-[#5E564F]/60">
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
        </ScrollReveal>
      </section>

      {/* 7. Coffee, Shakes & Celebration Cakes */}
      <section className="py-20 bg-[#FAF6F0]">
        <ScrollReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="font-script text-2xl text-[#C86D2D] flex items-center gap-2">
                <Coffee className="h-5 w-5" />
                Cafe &amp; Bakery Bar
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#26221E] mt-1">
                Coffee, Shakes &amp; Celebration Cakes
              </h2>
            </div>
            <Link
              href="/menu?category=beverages"
              className="text-sm font-semibold text-[#C86D2D] hover:underline"
            >
              See All Beverages &amp; Desserts →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {beverageItems.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* 8. Customer Reviews */}
      <section id="reviews" className="py-20 bg-[#F5ECE0]/60 border-t border-[#E0A12E]/20">
        <ScrollReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="font-script text-2xl text-[#C86D2D]">
                Guest Stories
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#26221E] mt-1">
                Loved Across Nihal Singh Wala
              </h2>
            </div>
            <a
              href={settings.google_maps_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#FFFDF9] border border-[#E0A12E]/40 px-5 py-2.5 text-xs font-semibold text-[#26221E] hover:bg-[#E0A12E]/25 transition"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#C86D2D]" />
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
                          className="h-4 w-4 fill-[#E0A12E] text-[#E0A12E]"
                        />
                      ))}
                    </div>
                    <span className="rounded-full bg-[#F5ECE0] px-3 py-1 text-[11px] font-medium text-[#C86D2D]">
                      {rev.order_type || "Google Review"}
                    </span>
                  </div>
                  <p className="text-sm text-[#5E564F] leading-relaxed">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                </div>
                <div className="mt-5 border-t border-[#E0A12E]/20 pt-4 flex items-center justify-between">
                  <div>
                    <p className="font-display text-lg font-medium text-[#26221E]">
                      {rev.author_name}
                    </p>
                    <p className="text-xs text-[#5E564F]">
                      {rev.relative_date}
                      {rev.price_per_person ? ` · ${rev.price_per_person}` : ""}
                    </p>
                  </div>
                  <a
                    href={rev.source_url || settings.google_maps_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-[#C86D2D] hover:underline"
                  >
                    Google
                  </a>
                </div>
              </article>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* 9. Gallery Preview */}
      <section className="py-16 bg-[#FAF6F0]">
        <ScrollReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="font-script text-2xl text-[#C86D2D]">
                Real Moments
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#26221E] mt-1">
                Inside KD Young
              </h2>
            </div>
            <Link
              href="/gallery"
              className="text-sm font-semibold text-[#C86D2D] hover:underline"
            >
              Open Full Gallery →
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {gallery.map((g) => (
              <Link
                key={g.id}
                href="/gallery"
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#FFFDF9] p-2 shadow-[0_14px_35px_rgba(46,30,23,0.06)] border border-[#E0A12E]/20"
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
        </ScrollReveal>
      </section>

      {/* 10. Signature Mocha Espresso Banner + Location & Visit Us */}
      <section id="visit" className="py-20 bg-[#FAF6F0]">
        <ScrollReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="group relative overflow-hidden rounded-[32px] bg-[#1D1A17] px-6 py-12 sm:px-12 lg:px-16 text-[#F5ECE0] shadow-[0_32px_75px_rgba(30,19,14,0.28)] border border-[#E0A12E]/35">
            {/* Blurred Real Restaurant Interior Background */}
            <img
              src="/images/real/interior-seating.jpg"
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover blur-[4px] scale-110 opacity-40 transition-transform duration-700 group-hover:scale-115"
            />
            {/* Rich Espresso & Mocha Gradient Scrim */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(115deg, rgba(29,26,23,0.90) 0%, rgba(38,34,30,0.80) 55%, rgba(29,26,23,0.90) 100%)",
              }}
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5">
                <div className="relative overflow-hidden rounded-2xl bg-white/10 p-2 backdrop-blur-md border border-[#E0A12E]/40 shadow-2xl">
                  <img
                    src="/images/real/cakes-display.jpg"
                    alt="KD Young Celebration Cakes & Cafe Counter"
                    className="h-64 sm:h-72 w-full rounded-xl object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute bottom-4 left-4 rounded-full bg-[#1D1A17]/85 backdrop-blur-md border border-[#E0A12E]/40 px-3.5 py-1 text-[11px] font-semibold text-[#F5ECE0]">
                    Fresh Bakery &amp; Live Counter
                  </span>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <p className="font-script text-2xl sm:text-3xl text-[#E0A12E]">
                  Visit or Order Fresh
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-medium leading-[1.1]">
                  Dine-In, Pickup or Order Direct on WhatsApp
                </h2>
                <div className="flex flex-wrap gap-2.5 text-xs text-[#F5ECE0]/85">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-xs border border-white/15 px-3.5 py-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#E0A12E]" />
                    Guru Gobind Colony, Nihal Singh Wala
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-xs border border-white/15 px-3.5 py-1.5">
                    <Clock className="h-3.5 w-3.5 text-[#E0A12E]" />
                    {settings.opening_hours}
                  </span>
                </div>
                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href={`https://wa.me/${cleanWa}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#F5ECE0] px-7 py-3.5 text-xs font-semibold text-[#26221E] shadow-lg hover:bg-white transition"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Order on WhatsApp
                  </a>
                  <a
                    href={settings.google_maps_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-xs border border-white/20 px-6 py-3.5 text-xs font-semibold text-[#F5ECE0] hover:bg-white/20 transition"
                  >
                    <MapPin className="h-4 w-4 text-[#E0A12E]" />
                    Get Directions
                  </a>
                  <a
                    href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-xs border border-white/20 px-6 py-3.5 text-xs font-semibold text-[#F5ECE0] hover:bg-white/20 transition"
                  >
                    <Phone className="h-4 w-4 text-[#E0A12E]" />
                    {settings.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 card-luxury p-7 space-y-5">
              <div>
                <p className="font-script text-2xl text-[#C86D2D]">
                  Table &amp; Party Enquiry
                </p>
                <h3 className="font-display text-3xl font-medium text-[#26221E] mt-1">
                  Reserve Your Moment
                </h3>
              </div>
              <div className="space-y-2 text-xs text-[#5E564F]">
                <p className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[#C86D2D]" />
                  {settings.opening_hours}
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#C86D2D]" />
                  {settings.address}
                </p>
              </div>
              <EnquiryForm />
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="rounded-3xl bg-[#FFFDF9] p-2.5 shadow-[0_18px_45px_rgba(46,30,23,0.06)] border border-[#E0A12E]/25">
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
        </ScrollReveal>
      </section>

      {/* 11. Premium Espresso Footer */}
      <Footer settings={settings} />
    </div>
  );
}
