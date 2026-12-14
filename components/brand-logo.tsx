import React from "react";

interface BrandLogoProps {
  variant?: "light-bg" | "dark-bg";
}

export function BrandLogo({ variant = "light-bg" }: BrandLogoProps) {
  const isDarkBg = variant === "dark-bg";

  return (
    <span className="inline-flex items-center gap-2.5 sm:gap-3">
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-8 w-8 sm:h-9 sm:w-9 shrink-0"
      >
        <rect
          width="36"
          height="36"
          rx="2"
          fill={isDarkBg ? "#0F766E" : "#0E3A40"}
        />
        {/* Structural N / Acoustic Baffle Bars */}
        <rect x="7" y="8" width="4" height="20" fill="#FFFFFF" />
        <rect x="25" y="8" width="4" height="20" fill="#FFFFFF" />
        <polygon points="11,8 15,8 25,28 21,28" fill="#99F6E4" />
        {/* Architectural Copper Accent Bar */}
        <rect x="7" y="25" width="22" height="3" fill="#B45309" />
      </svg>

      <span className="flex flex-col leading-tight">
        <span
          className={`text-[13px] sm:text-base font-bold tracking-tight ${
            isDarkBg ? "text-white" : "text-[#0e3a40]"
          }`}
        >
          NORTH ENGINEERING WORKS
        </span>
        <span
          className={`text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.08em] sm:tracking-[0.14em] ${
            isDarkBg ? "text-teal-200" : "text-zinc-600"
          }`}
        >
          Acoustics &amp; Industrial Fabrication
        </span>
      </span>
    </span>
  );
}
