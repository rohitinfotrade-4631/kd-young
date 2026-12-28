"use client";

import React, { useEffect, useState } from "react";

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
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#1E130E] text-[#F7EFE5] transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] ${
        phase === "exiting" ? "-translate-y-full" : "translate-y-0"
      }`}
      aria-hidden="true"
    >
      <div className="flex flex-col items-center gap-5 px-6 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#C49E76]/60 bg-[#2E1E17] font-display text-2xl font-semibold tracking-wider text-[#F7EFE5] shadow-lg">
          KD
        </div>
        <div>
          <p className="font-display text-3xl sm:text-4xl font-medium tracking-[0.14em] text-[#F7EFE5]">
            KD YOUNG
          </p>
          <p className="mt-1 text-[11px] uppercase tracking-[0.32em] text-[#C49E76]">
            Cafe &amp; Restaurant
          </p>
        </div>
        <div className="h-[2px] w-44 overflow-hidden rounded-full bg-[#2E1E17]">
          <div className="h-full w-full origin-left bg-[#C49E76] animate-[loaderBar_0.75s_ease-out_forwards]" />
        </div>
      </div>
    </div>
  );
}
