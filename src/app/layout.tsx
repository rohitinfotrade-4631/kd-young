import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans, Satisfy } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/CartProvider";
import { CartDrawer } from "@/components/CartDrawer";
import { PageLoader } from "@/components/PageLoader";
import { getSiteSettings } from "@/lib/db";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const satisfy = Satisfy({
  variable: "--font-satisfy",
  subsets: ["latin"],
  weight: ["400"],
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = getSiteSettings();
  return {
    title: settings.seo_title,
    description: settings.seo_description,
    keywords: [
      "KD Young Cafe & Restaurant",
      "Cafe in Nihal Singh Wala",
      "Restaurant in Nihal Singh Wala",
      "Pizza and Burger in Nihal Singh Wala",
      "Food and Drinks in Nihal Singh Wala",
      "Guru Gobind Colony Nihal Singh Wala",
    ],
    openGraph: {
      title: settings.seo_title,
      description: settings.seo_description,
      type: "website",
      locale: "en_IN",
      images: ["/images/real/exterior-facade.jpg"],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = getSiteSettings();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: settings.business_name,
    image: "/images/real/exterior-facade.jpg",
    telephone: settings.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "H7QM+8GG, Guru Gobind Colony",
      addressLocality: "Nihal Singh Wala",
      addressRegion: "Punjab",
      postalCode: "142055",
      addressCountry: "IN",
    },
    openingHours: "Mo-Su 09:30-21:30",
    servesCuisine: ["Cafe", "Burgers", "Pizza", "Indian", "Tandoori", "Beverages"],
    priceRange: "₹200-₹1,400",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: settings.rating || "4.9",
      reviewCount: settings.review_count || "86",
    },
  };

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${playfair.variable} ${plusJakarta.variable} ${satisfy.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FAF6F0] text-[#26221E]">
        <PageLoader />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <CartProvider whatsappNumber={settings.whatsapp_number}>
          {children}
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
