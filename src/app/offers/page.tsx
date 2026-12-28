import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { OfferAddButton } from "@/components/OfferAddButton";
import { getOffers, getSiteSettings } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Special Offers & Combos | KD YOUNG CAFE & RESTAURANT",
  description:
    "Explore value meal combos, burger & shake deals, and family pizza feasts at KD Young Cafe & Restaurant in Nihal Singh Wala.",
};

export default function OffersPage() {
  const settings = getSiteSettings();
  const offers = getOffers(true);

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF7F1]">
      <Navbar
        businessName={settings.business_name}
        whatsappNumber={settings.whatsapp_number}
      />

      <section className="relative overflow-hidden bg-[#FBF7F1] pt-32 pb-12 text-center">
        <div className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 h-[380px] w-[580px] rounded-full mocha-radial-glow opacity-80" />
        <div className="relative mx-auto max-w-4xl px-4">
          <p className="font-script text-2xl text-[#73503C]">
            Curated Value Deals
          </p>
          <h1 className="font-display text-5xl sm:text-6xl font-medium text-[#2E1E17] mt-1">
            Special Food Combos
          </h1>
          <p className="mt-3 text-sm text-[#6E5D53] max-w-xl mx-auto">
            Handpicked meal pairings crafted for friends, families, and weekend
            gatherings in Nihal Singh Wala.
          </p>
        </div>
      </section>

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 lg:px-8 space-y-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {offers.map((offer) => (
            <div key={offer.id} className="card-luxury flex flex-col p-5">
              <div className="relative h-56 overflow-hidden rounded-2xl">
                <img
                  src={offer.image_url}
                  alt={offer.title}
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-[#2E1E17] px-3.5 py-1 text-[11px] font-semibold text-[#F7EFE5]">
                  <Sparkles className="h-3 w-3 text-[#C49E76]" />
                  {offer.badge || "Special Offer"}
                </span>
              </div>
              <div className="flex-1 pt-5 flex flex-col justify-between space-y-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#C49E76]">
                    {offer.subtitle}
                  </p>
                  <h2 className="font-display text-2xl font-medium text-[#2E1E17] mt-1">
                    {offer.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#6E5D53]">
                    {offer.description}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-[#C49E76]/15">
                  <div>
                    <span className="font-display text-2xl font-semibold text-[#73503C]">
                      ₹{offer.offer_price}
                    </span>
                    {offer.original_price > offer.offer_price && (
                      <span className="ml-2 text-sm line-through text-[#6E5D53]/60">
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

        <div className="rounded-[28px] bg-[#2E1E17] px-8 py-10 text-center text-[#F7EFE5] border border-[#C49E76]/25">
          <p className="font-script text-2xl text-[#C49E76]">
            Want to customize your order?
          </p>
          <h3 className="font-display text-3xl font-medium mt-1">
            Explore All 11 Menu Categories
          </h3>
          <Link
            href="/menu"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#F7EFE5] px-7 py-3 text-xs font-semibold text-[#2E1E17] hover:bg-white transition"
          >
            Browse Full Menu <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </main>

      <Footer settings={settings} />
    </div>
  );
}
