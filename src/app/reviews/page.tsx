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
    <div className="min-h-screen flex flex-col bg-[#FBF7F1]">
      <Navbar
        businessName={settings.business_name}
        whatsappNumber={settings.whatsapp_number}
      />

      <section className="relative overflow-hidden bg-[#FBF7F1] pt-32 pb-12 text-center">
        <div className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 h-[380px] w-[580px] rounded-full mocha-radial-glow opacity-80" />
        <div className="relative mx-auto max-w-4xl px-4">
          <p className="font-script text-2xl text-[#73503C]">
            Verified Google Reviews
          </p>
          <h1 className="font-display text-5xl sm:text-6xl font-medium text-[#2E1E17] mt-1">
            Guest Stories
          </h1>
          <p className="mt-3 text-sm text-[#6E5D53] max-w-xl mx-auto">
            Genuine feedback from guests who dined in, picked up, or ordered
            delivery from KD Young Cafe &amp; Restaurant.
          </p>
        </div>
      </section>

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 lg:px-8 space-y-12">
        {/* Rating Summary Card */}
        <div className="rounded-[24px] bg-[#2E1E17] p-8 text-[#F7EFE5] flex flex-col md:flex-row items-center justify-between gap-6 border border-[#C49E76]/30 shadow-lg">
          <div className="flex items-center gap-5">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#1E130E] border border-[#C49E76]/40 font-display text-4xl font-semibold text-[#C49E76]">
              {settings.rating}
            </div>
            <div>
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-[#C49E76] text-[#C49E76]"
                  />
                ))}
              </div>
              <p className="font-display text-2xl font-medium mt-1">
                Rated {settings.rating} out of 5 Stars
              </p>
              <p className="text-xs text-[#F7EFE5]/70">
                Based on {settings.review_count} verified Google Maps reviews
              </p>
            </div>
          </div>

          <a
            href={settings.google_maps_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#F7EFE5] px-6 py-3 text-xs font-semibold text-[#2E1E17] hover:bg-white transition"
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
                        className="h-4 w-4 fill-[#C49E76] text-[#C49E76]"
                      />
                    ))}
                  </div>
                  <span className="rounded-full bg-[#F7EFE5] px-3 py-1 text-[11px] font-medium text-[#73503C]">
                    {rev.order_type || "Google Review"}
                  </span>
                </div>
                <p className="text-sm text-[#6E5D53] leading-relaxed">
                  &ldquo;{rev.comment}&rdquo;
                </p>
              </div>
              <div className="mt-5 border-t border-[#C49E76]/20 pt-4 flex items-center justify-between">
                <div>
                  <p className="font-display text-lg font-medium text-[#2E1E17]">
                    {rev.author_name}
                  </p>
                  <p className="text-xs text-[#6E5D53]">
                    {rev.relative_date}
                    {rev.price_per_person ? ` · ${rev.price_per_person}` : ""}
                  </p>
                </div>
                <a
                  href={rev.source_url || settings.google_maps_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#73503C] hover:underline"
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
