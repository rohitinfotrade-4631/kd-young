import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MenuBrowser } from "@/components/MenuBrowser";
import { getCategories, getMenuItems, getSiteSettings } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Digital Menu | KD YOUNG CAFE & RESTAURANT - Nihal Singh Wala",
  description:
    "Explore burgers, stone-baked pizzas, wraps, fried chicken, pasta, tandoori chaap, coffee, shakes, cakes & gym lover meals at KD Young Cafe & Restaurant.",
};

export default async function MenuPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const sp = await searchParams;
  const settings = getSiteSettings();
  const categories = getCategories(true);
  const items = getMenuItems(true);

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
            Freshly Prepared to Order
          </p>
          <h1 className="font-display text-5xl sm:text-6xl font-medium text-[#2E262A] mt-1">
            Our Complete Menu
          </h1>
          <p className="mt-3 text-sm text-[#6E696C] max-w-xl mx-auto">
            Browse by category, filter Veg / Non-Veg, choose sizes, and order
            instantly via WhatsApp or online checkout.
          </p>
        </div>
      </section>

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <MenuBrowser
          categories={categories}
          items={items}
          initialCategory={sp.category || "all"}
          initialQuery={sp.q || ""}
        />
      </main>

      <Footer settings={settings} />
    </div>
  );
}
