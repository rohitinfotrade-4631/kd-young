import React from "react";

export function BrandEmblem({
  className = "h-10 w-10",
  variant = "light",
}: {
  className?: string;
  variant?: "light" | "dark";
}) {
  const outerFill = variant === "light" ? "#2E1E17" : "#1E130E";
  const ringStroke = "#C49E76";
  const monoFill = "#F7EFE5";

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="60" height="60" rx="18" fill={outerFill} />
      <rect
        x="5.5"
        y="5.5"
        width="53"
        height="53"
        rx="14.5"
        stroke={ringStroke}
        strokeWidth="1.5"
        strokeOpacity="0.85"
      />
      <path
        d="M27 16C27 13.5 29.5 13 29.5 10.5M32 15C32 12 34.5 11.5 34.5 9M37 16C37 13.5 39.5 13 39.5 10.5"
        stroke={ringStroke}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <text
        x="32"
        y="40"
        textAnchor="middle"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontWeight="700"
        fontSize="21"
        letterSpacing="1.2"
        fill={monoFill}
      >
        KD
      </text>
      <path
        d="M18 46.5C23 49.5 41 49.5 46 46.5"
        stroke={ringStroke}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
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
        className="h-10 w-10 sm:h-11 sm:w-11 shrink-0 transition-transform duration-300 group-hover:scale-105 shadow-sm rounded-[14px]"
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
