import React from "react";
import Image from "next/image";

interface BrandLogoProps {
  variant?: "light-bg" | "dark-bg";
}

export function BrandLogo({ variant = "light-bg" }: BrandLogoProps) {
  const isDarkBg = variant === "dark-bg";

  if (isDarkBg) {
    return (
      <span className="inline-block rounded-[2px] bg-white px-2.5 py-1.5">
        <Image
          src="/images/logo.jpg"
          alt="North Engineering Works — Engineering, Fabrication & Acoustic Solutions"
          width={1600}
          height={533}
          className="h-9 w-auto object-contain"
        />
      </span>
    );
  }

  return (
    <span className="inline-flex items-center">
      <Image
        src="/images/logo.jpg"
        alt="North Engineering Works — Engineering, Fabrication & Acoustic Solutions"
        width={1600}
        height={533}
        priority
        className="h-9 w-auto sm:h-11 object-contain"
      />
    </span>
  );
}
