"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export function HeroSection() {
  return (
    <section className="relative min-h-screen bg-[#0a0a0a] overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-watch-clean.png"
          alt="Luxury watch"
          fill
          priority
          className="object-cover object-right"
        />
        <div className="absolute inset-0 bg-black/65" />
      </div>

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-6 lg:px-12 py-4">
        {/* Logo */}
        <Link href="/">
          <div className="flex flex-col items-center border border-white/30 px-4 py-2 cursor-pointer">
            <span className="text-white text-lg tracking-[0.25em] font-serif">
              TIME
            </span>
            <span className="text-[#c9a962] text-[9px] tracking-[0.35em] italic">
              VAULT
            </span>
          </div>
        </Link>

        {/* Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <Link
            href="/about"
            className="text-white/70 hover:text-white transition"
          >
            Despre noi
          </Link>

          <Link
            href="/library"
            className="text-white/70 hover:text-white transition"
          >
            Collecție
          </Link>

          <Link
            href="#contact"
            className="text-white/70 hover:text-white transition"
          >
            Contact
          </Link>
        </nav>
      </header>

      {/* Hero content */}
      <div className="relative z-10 flex items-center min-h-[80vh] px-6 lg:px-12">
        <div className="max-w-lg">
          <h1 className="font-serif text-white text-4xl lg:text-5xl italic">
            PĂSTRÂND ELEGANȚA,
            <br />
            CAPTÂND TIMPUL
          </h1>

          <p className="text-white/50 mt-4">
            Sărbătoriți fiecare moment în lux atemporal
          </p>

          <Link
            href="/library"
            className="inline-block mt-6 px-6 py-2.5 bg-[#c9a962] text-black text-sm font-medium hover:bg-[#d4b872] transition"
          >
            Explorați acum
          </Link>
        </div>
      </div>
    </section>
  );
}
