"use client";

import Image from "next/image";
import Link from "next/link";
import { Search } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Fundal imagine */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/about-us.jpg"
          alt="Luxury watch background"
          fill
          className="object-cover"
          priority
        />
        {/* Gradient peste imagine */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/90 to-[#111111]/90" />
      </div>

      {/* Header navigabil */}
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
            Colecție
          </Link>

          <Link
            href="#contact"
            className="text-white/70 hover:text-white transition"
          >
            Contact
          </Link>
        </nav>
      </header>

      {/* Conținutul principal */}
      <section className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 px-6 lg:px-12 py-24 relative z-10">
        {/* Left Text */}
        <div className="flex-1 text-center lg:text-left">
          <h2 className="text-white font-serif text-5xl md:text-6xl mb-6 tracking-wide drop-shadow-lg">
            Despre <span className="text-[#c9a962]">Noi</span>
          </h2>
          <p className="text-white/50 mb-6 text-lg md:text-xl leading-relaxed">
            La <span className="text-[#c9a962] font-medium">Time Vault</span>,
            ne dedicăm pasiunii pentru ceasuri de lux și atenției pentru
            detaliu. Fiecare piesă din colecția noastră este selectată cu grijă
            pentru a aduce eleganță și rafinament în fiecare moment al vieții
            tale.
          </p>
          <p className="text-white/40 text-sm md:text-base">
            Fie că ești pasionat de ceasuri{" "}
            <span className="text-[#c9a962]">clasice</span>,{" "}
            <span className="text-[#c9a962]">sport</span> sau{" "}
            <span className="text-[#c9a962]">premium</span>, noi îți oferim
            experiența unui timp păstrat cu stil.
          </p>
        </div>

        {/* Right Image */}
        <div className="flex-1 relative w-full h-80 md:h-96 lg:h-[32rem]">
          <Image
            src="/images/about-usR.jpg"
            alt="Luxury watch closeup"
            fill
            className="object-cover rounded-3xl shadow-2xl hover:scale-105 transition-transform duration-700"
          />
          {/* Glow effect */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-[#c9a962]/10 rounded-full blur-3xl pointer-events-none" />
        </div>
      </section>

      {/* Decorative accents */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-15%] left-[-10%] w-80 h-80 bg-[#c9a962]/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-[-15%] right-[-10%] w-80 h-80 bg-[#c9a962]/10 rounded-full blur-2xl animate-pulse-slow" />
        <div className="absolute top-1/4 right-0 w-[2px] h-[300px] bg-white/5 rotate-12" />
        <div className="absolute bottom-1/3 left-0 w-[2px] h-[200px] bg-white/5 -rotate-12" />
      </div>
    </main>
  );
}
