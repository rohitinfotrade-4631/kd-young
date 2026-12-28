"use client";

import React, { useEffect, useState } from "react";
import { BrandEmblem } from "./BrandLogo";

export function PageLoader() {
  const [phase, setPhase] = useState<"loading" | "exiting" | "done">("loading");

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setPhase("done");
      return;
    }

    const t1 = setTimeout(() => setPhase("exiting"), 750);
    const t2 = setTimeout(() => setPhase("done"), 1350);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#18120E] text-[#FAF6F0] transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] ${
        phase === "exiting" ? "-translate-y-full" : "translate-y-0"
      }`}
      aria-hidden="true"
    >
      <div className="flex flex-col items-center gap-5 px-6 text-center">
        <BrandEmblem variant="dark" className="h-24 w-24 shadow-2xl" />
        <div>
          <p className="font-display text-3xl sm:text-4xl font-medium tracking-[0.14em] text-[#FAF6F0]">
            KD YOUNG
          </p>
          <p className="mt-1 text-[11px] uppercase tracking-[0.32em] text-[#D99B26]">
            Cafe &amp; Restaurant
          </p>
        </div>
        <div className="h-[2px] w-44 overflow-hidden rounded-full bg-[#231B16]">
          <div className="h-full w-full origin-left bg-[#C86D2D] animate-[loaderBar_0.75s_ease-out_forwards]" />
        </div>
      </div>
    </div>
  );
}
