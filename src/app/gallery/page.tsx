import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { GalleryClient } from "@/components/GalleryClient";
import { getGalleryItems, getSiteSettings } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Gallery | KD YOUNG CAFE & RESTAURANT - Nihal Singh Wala",
  description:
    "Explore authentic photos of KD Young Cafe & Restaurant interior, yellow seating, golden partitions, exterior signage, cakes, shakes & signature food.",
};

export default function GalleryPage() {
  const settings = getSiteSettings();
  const items = getGalleryItems();

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDFB]">
      <Navbar
        businessName={settings.business_name}
        whatsappNumber={settings.whatsapp_number}
      />

      <section className="relative overflow-hidden bg-[#FFFDFB] pt-32 pb-12 text-center">
        <div className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 h-[380px] w-[580px] rounded-full peach-radial-glow opacity-80" />
        <div className="relative mx-auto max-w-4xl px-4">
          <p className="font-script text-2xl text-[#DC843E]">
            Authentic Restaurant Photography
          </p>
          <h1 className="font-display text-5xl sm:text-6xl font-medium text-[#2E262A] mt-1">
            Restaurant Gallery
          </h1>
          <p className="mt-3 text-sm text-[#6E696C] max-w-xl mx-auto">
            Take a tour of our Nihal Singh Wala cafe — from our illuminated
            entrance and golden-yellow booth seating to freshly plated dishes.
          </p>
        </div>
      </section>

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <GalleryClient items={items} />
      </main>

      <Footer settings={settings} />
    </div>
  );
}
