import React from "react";
import type { Metadata } from "next";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { EnquiryForm } from "@/components/EnquiryForm";
import { getSiteSettings } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact & Visit Us | KD YOUNG CAFE & RESTAURANT",
  description:
    "Visit KD Young Cafe & Restaurant at H7QM+8GG, Guru Gobind Colony, Nihal Singh Wala, Punjab 142055. Call +91 98885 72828 or book a table online.",
};

export default function ContactPage() {
  const settings = getSiteSettings();
  const cleanWa = settings.whatsapp_number.replace(/[^0-9]/g, "");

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
            We&apos;d Love to Host You
          </p>
          <h1 className="font-display text-5xl sm:text-6xl font-medium text-[#26221E] mt-1">
            Contact &amp; Visit Us
          </h1>
          <p className="mt-3 text-sm text-[#5E564F] max-w-xl mx-auto">
            Reserve a booth, order a custom celebration cake, or drop by our
            Nihal Singh Wala cafe for dine-in, kerbside pickup, or delivery.
          </p>
        </div>
      </section>

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 lg:px-8 space-y-12">
        {/* 3 Luxury Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card-luxury p-7 space-y-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F5ECE0] text-[#C86D2D]">
              <MapPin className="h-5 w-5" />
            </span>
            <h2 className="font-display text-2xl font-medium text-[#26221E]">
              Our Location
            </h2>
            <p className="text-sm text-[#5E564F] leading-relaxed">
              {settings.address}
            </p>
            <a
              href={settings.google_maps_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block pt-1 text-xs font-semibold text-[#C86D2D] hover:underline"
            >
              Get Directions on Google Maps →
            </a>
          </div>

          <div className="card-luxury p-7 space-y-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F5ECE0] text-[#C86D2D]">
              <Phone className="h-5 w-5" />
            </span>
            <h2 className="font-display text-2xl font-medium text-[#26221E]">
              Phone &amp; WhatsApp
            </h2>
            <p className="text-sm text-[#5E564F]">{settings.phone}</p>
            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                className="rounded-full bg-[#26221E] px-4 py-2 text-xs font-semibold text-[#F5ECE0] hover:bg-[#C86D2D] transition"
              >
                Call Now
              </a>
              <a
                href={`https://wa.me/${cleanWa}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F5ECE0] border border-[#E0A12E]/45 px-4 py-2 text-xs font-semibold text-[#26221E] hover:bg-[#E0A12E] transition"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#C86D2D]" />
                WhatsApp
              </a>
            </div>
          </div>

          <div className="card-luxury p-7 space-y-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F5ECE0] text-[#C86D2D]">
              <Clock className="h-5 w-5" />
            </span>
            <h2 className="font-display text-2xl font-medium text-[#26221E]">
              Opening Hours
            </h2>
            <p className="text-sm text-[#5E564F]">{settings.opening_hours}</p>
            <p className="text-xs text-[#C86D2D] font-medium">
              Dine-In · Kerbside Pickup · No-Contact Delivery
            </p>
          </div>
        </div>

        {/* Enquiry Form + Map & Real Photos */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 card-luxury p-8 space-y-5">
            <div>
              <p className="font-script text-2xl text-[#C86D2D]">
                Send Us a Message
              </p>
              <h2 className="font-display text-3xl font-medium text-[#26221E] mt-1">
                Table &amp; Party Enquiry
              </h2>
              <p className="text-xs text-[#5E564F] mt-1">
                Planning a birthday celebration, family dinner, or custom cake?
                Write to us below.
              </p>
            </div>
            <EnquiryForm />
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="rounded-3xl bg-[#FFFDF9] p-2.5 shadow-[0_18px_45px_rgba(46,30,23,0.08)] border border-[#E0A12E]/25">
              <iframe
                title="KD Young Cafe & Restaurant Google Map"
                src="https://maps.google.com/maps?q=KD+YOUNG+CAFE+%26+RESTAURANT+Nihal+Singh+Wala+Punjab&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="h-[340px] w-full rounded-2xl border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[#FFFDF9] p-2 border border-[#E0A12E]/25 shadow-sm">
                <img
                  src="/images/real/exterior-facade.jpg"
                  alt="KD Young Exterior"
                  className="h-44 w-full object-cover rounded-xl"
                />
              </div>
              <div className="rounded-2xl bg-[#FFFDF9] p-2 border border-[#E0A12E]/25 shadow-sm">
                <img
                  src="/images/real/interior-seating.jpg"
                  alt="KD Young Yellow Seating"
                  className="h-44 w-full object-cover rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer settings={settings} />
    </div>
  );
}
