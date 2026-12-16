"use client";

import React, { useState } from "react";
import Image from "next/image";

interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
}

export function ProductGallery({ images }: { images: GalleryImage[] }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const current = images[selectedIndex] ?? images[0];
  const isSvg = current.src.endsWith(".svg");

  return (
    <div>
      <div className="border border-zinc-300 bg-[#f2f4f4] p-3">
        <Image
          key={current.src}
          src={current.src}
          alt={current.alt}
          width={640}
          height={480}
          className={`animate-gallery-fade h-72 sm:h-80 w-full border border-zinc-200 bg-white ${
            isSvg ? "object-contain p-2" : "object-cover"
          }`}
          priority
        />
        <p className="mt-2 text-xs font-medium text-zinc-600">
          {current.caption}
        </p>
      </div>

      {images.length > 1 && (
        <div className="no-print mt-3 grid grid-cols-3 sm:grid-cols-4 gap-2">
          {images.map((img, idx) => {
            const active = idx === selectedIndex;
            const thumbIsSvg = img.src.endsWith(".svg");
            return (
              <button
                key={img.src}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={`border p-1 bg-white text-left ${
                  active
                    ? "border-[#0e3a40] ring-1 ring-[#0e3a40]"
                    : "border-zinc-300 hover:border-zinc-500"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={160}
                  height={120}
                  className={`h-16 w-full bg-[#f2f4f4] ${
                    thumbIsSvg ? "object-contain p-1" : "object-cover"
                  }`}
                />
                <span className="mt-1 block truncate text-[10px] font-medium text-zinc-600">
                  {thumbIsSvg ? "CAD Drawing" : "Product Photo"}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
