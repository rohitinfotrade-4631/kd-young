import React from "react";

export function BrandEmblem({
  className = "h-12 w-12",
}: {
  className?: string;
  variant?: "light" | "dark";
}) {
  return (
    <img
      src="/images/real/kd-logo-mocha.png"
      alt="KD Young Cafe & Restaurant Logo"
      className={`${className} rounded-full object-cover object-center shadow-sm ring-2 ring-[#C49E76]/60 bg-[#73503C]`}
    />
  );
}

export function BrandLogo({
  businessName = "KD Young",
  variant = "light",
}: {
  businessName?: string;
  variant?: "light" | "dark";
}) {
  const titleColor = variant === "light" ? "text-[#2E1E17]" : "text-[#F7EFE5]";
  const subColor = variant === "light" ? "text-[#73503C]" : "text-[#C49E76]";

  return (
    <div className="inline-flex items-center gap-3 group">
      <BrandEmblem
        variant={variant}
        className="h-12 w-12 sm:h-[52px] sm:w-[52px] shrink-0 transition-transform duration-300 group-hover:scale-105"
      />
      <div className="leading-none">
        <p
          className={`font-display text-xl sm:text-2xl font-semibold tracking-[0.04em] ${titleColor}`}
        >
          {businessName.includes("KD YOUNG") ? "KD Young" : businessName}
        </p>
        <p
          className={`text-[9px] font-semibold uppercase tracking-[0.26em] mt-1 ${subColor}`}
        >
          — Cafe &amp; Restaurant —
        </p>
      </div>
    </div>
  );
}
