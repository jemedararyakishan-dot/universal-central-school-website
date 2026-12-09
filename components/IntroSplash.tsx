"use client";

import React, { useEffect } from "react";
import Image from "next/image";

export default function IntroSplash() {
  const dismiss = () => {
    try {
      sessionStorage.setItem("ucs-intro-seen", "1");
    } catch {
      // sessionStorage unavailable
    }
    const root = document.documentElement;
    root.setAttribute("data-ucs-intro", "exiting");
    window.setTimeout(() => {
      root.removeAttribute("data-ucs-intro");
    }, 350);
  };

  useEffect(() => {
    const root = document.documentElement;
    if (root.getAttribute("data-ucs-intro") !== "active") {
      return;
    }

    try {
      sessionStorage.setItem("ucs-intro-seen", "1");
    } catch {
      // sessionStorage unavailable
    }

    const exitTimer = window.setTimeout(() => {
      root.setAttribute("data-ucs-intro", "exiting");
    }, 1550);

    const doneTimer = window.setTimeout(() => {
      root.removeAttribute("data-ucs-intro");
    }, 1900);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        window.clearTimeout(exitTimer);
        window.clearTimeout(doneTimer);
        dismiss();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div
      aria-label="Universal Central School welcome intro"
      className="ucs-intro-overlay fixed inset-0 z-[70] flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#060E20] via-[#0B1B3D] to-[#08142C] px-6 text-white"
    >
      {/* Subtle architectural navy & gold ambient glow */}
      <div className="pointer-events-none absolute -left-32 top-1/4 h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-[#1D4ED8]/15 blur-[110px]" />
      <div className="pointer-events-none absolute -right-32 bottom-1/4 h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-[#D4A853]/15 blur-[110px]" />

      {/* Center Crest & School Name */}
      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Official Logo Crest with Restrained Gold Light Sweep */}
        <div className="ucs-intro-logo relative flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center overflow-hidden rounded-3xl border border-[#D4A853]/45 bg-white p-3 shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
          <Image
            src="/ucs-logo.png"
            alt="Universal Central School official logo"
            fill
            loading="eager"
            sizes="128px"
            className="object-contain p-2.5"
          />
          <span
            aria-hidden="true"
            className="ucs-intro-sweep pointer-events-none absolute inset-y-0 -left-full w-2/3 bg-gradient-to-r from-transparent via-[#DFB76C]/35 to-transparent"
          />
        </div>

        {/* School Identity Reveal */}
        <div className="ucs-intro-title mt-6 sm:mt-7">
          <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.35em] text-[#DFB76C]">
            Since 1994 · Mahabubnagar
          </p>
          <p className="mt-2.5 text-2xl sm:text-4xl font-semibold tracking-tight text-white">
            Universal Central School
          </p>
          <div className="mx-auto mt-4 h-px w-24 bg-gradient-to-r from-transparent via-[#D4A853]/70 to-transparent" />
        </div>
      </div>

      {/* Skip Control */}
      <button
        type="button"
        onClick={dismiss}
        aria-label="Skip opening animation"
        className="absolute bottom-7 right-6 sm:bottom-8 sm:right-8 z-20 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-medium text-white/80 backdrop-blur-md transition hover:border-[#D4A853]/60 hover:text-[#DFB76C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853]"
      >
        Skip →
      </button>
    </div>
  );
}
