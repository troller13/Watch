"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const hourglassImages = [
  { src: "/images/hourglass.png", alt: "Featured hourglass 1" },
  { src: "/images/hourglass2.jpg", alt: "Featured hourglass 2" },
  { src: "/images/hourglass3.jpg", alt: "Featured hourglass 3" },
  { src: "/images/hourglass4.jpg", alt: "Featured hourglass 4" },
  { src: "/images/hourglass5.jpg", alt: "Featured hourglass 5" },
];

export function CategoriesSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Schimbare automată la fiecare 3 secunde
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % hourglassImages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-[#0a0a0a]">
      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Premium Card */}
        <Link
          href="/library/premium"
          className="group relative min-h-[180px] md:min-h-[220px] flex items-center justify-center overflow-hidden"
        >
          <Image
            src="/images/premium-watches.png"
            alt="Premium watches collection"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-black/30" />
          <h3 className="relative z-10 font-serif text-white text-xl md:text-2xl tracking-[0.15em]">
            PREMIUM
          </h3>
        </Link>

        {/* Classic Card */}
        <Link
          href="/library/classic"
          className="group relative min-h-[180px] md:min-h-[220px] flex items-center justify-center overflow-hidden"
        >
          <Image
            src="/images/classic-mechanism.png"
            alt="Classic clock mechanism"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-black/30" />
          <h3 className="relative z-10 font-serif text-white text-xl md:text-2xl tracking-[0.15em]">
            CLASSIC
          </h3>
        </Link>

        {/* Gifts Card */}
        <Link
          href="/library/gifts"
          className="group relative min-h-[180px] md:min-h-[220px] flex flex-col items-center justify-center text-center px-6 overflow-hidden"
        >
          <Image
            src="/images/gifts-box.png"
            alt="Luxury gift box"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-black/40" />
          <h3 className="relative z-10 font-serif text-white text-xl md:text-2xl tracking-[0.15em]">
            GIFTS
          </h3>
          <p className="relative z-10 text-white/60 mt-3 text-xs leading-relaxed max-w-[200px]">
            De la ceasuri atemporale la accesorii luxoase, descoperiți expresia
            perfectă a eleganței și rafinamentului.
          </p>
        </Link>
      </div>

      {/* Featured Hourglass Carousel */}
      <div className="relative mt-20 md:mt-28 h-[400px] md:h-[500px] lg:h-[600px]">
        {hourglassImages.map((img, idx) => (
          <Image
            key={idx}
            src={img.src}
            alt={img.alt}
            fill
            className={`object-cover transition-opacity duration-700 ${
              idx === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        {/* Indicators */}
        <div className="absolute top-1/2 right-6 -translate-y-1/2 flex flex-col gap-2 z-10">
          {hourglassImages.map((_, idx) => (
            <button
              key={idx}
              className={`w-3 h-3 rounded-full transition-colors ${
                idx === currentSlide
                  ? "bg-white"
                  : "border border-white/60 bg-transparent"
              }`}
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Explore More Button */}
        <Link
          href="/library/premium"
          className="absolute bottom-12 md:bottom-16 left-1/2 -translate-x-1/2 px-8 py-2.5 bg-white text-black text-sm font-medium tracking-wide hover:bg-white/90 transition-colors rounded z-10"
        >
          Explorați mai multe
        </Link>
      </div>
    </section>
  );
}
