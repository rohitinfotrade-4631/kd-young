import React from "react";
import type { Metadata } from "next";
import { ExternalLink, Star } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { getReviews, getSiteSettings } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Guest Reviews | KD YOUNG CAFE & RESTAURANT",
  description:
    "Read verified 4.9-star Google customer reviews for KD Young Cafe & Restaurant in Nihal Singh Wala, Punjab.",
};

export default function ReviewsPage() {
  const settings = getSiteSettings();
  const reviews = getReviews(true);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F0]">
      <Navbar
        businessName={settings.business_name}
        whatsappNumber={settings.whatsapp_number}
      />

      <section className="relative overflow-hidden bg-[#FAF6F0] pt-32 pb-12 text-center">
        <div className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 h-[380px] w-[580px] rounded-full mocha-radial-glow opacity-80" />
        <div className="relative mx-auto max-w-4xl px-4">
          <p className="font-script text-2xl text-[#C86D2D]">
            Verified Google Reviews
          </p>
          <h1 className="font-display text-5xl sm:text-6xl font-medium text-[#26221E] mt-1">
            Guest Stories
          </h1>
          <p className="mt-3 text-sm text-[#5E564F] max-w-xl mx-auto">
            Genuine feedback from guests who dined in, picked up, or ordered
            delivery from KD Young Cafe &amp; Restaurant.
          </p>
        </div>
      </section>

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 lg:px-8 space-y-12">
        {/* Rating Summary Card */}
        <div className="rounded-[24px] bg-[#26221E] p-8 text-[#F5ECE0] flex flex-col md:flex-row items-center justify-between gap-6 border border-[#E0A12E]/30 shadow-lg">
          <div className="flex items-center gap-5">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#1D1A17] border border-[#E0A12E]/40 font-display text-4xl font-semibold text-[#E0A12E]">
              {settings.rating}
            </div>
            <div>
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-[#E0A12E] text-[#E0A12E]"
                  />
                ))}
              </div>
              <p className="font-display text-2xl font-medium mt-1">
                Rated {settings.rating} out of 5 Stars
              </p>
              <p className="text-xs text-[#F5ECE0]/70">
                Based on {settings.review_count} verified Google Maps reviews
              </p>
            </div>
          </div>

          <a
            href={settings.google_maps_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#F5ECE0] px-6 py-3 text-xs font-semibold text-[#26221E] hover:bg-white transition"
          >
            View All Reviews on Google <ExternalLink className="h-4 w-4" />
          </a>
        </div>

        {/* Reviews Grid */}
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
      </main>

      <Footer settings={settings} />
    </div>
  );
}
