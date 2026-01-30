"use client";

import Image from "next/image";
import Link from "next/link";

export default function LibraryPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] relative overflow-hidden">
      {/* Fundal general */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/library-bg.jpg"
          alt="Luxury watches background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/80 to-[#111111]/90" />
      </div>

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-6 lg:px-12 py-4">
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
        <nav className="hidden md:flex items-center gap-8">
          <Link
            href="/about"
            className="text-white/70 hover:text-white transition"
          >
            About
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

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-32 relative z-10 flex flex-col gap-32">
        {/* PREMIUM */}
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-white font-serif text-5xl md:text-6xl mb-6 tracking-wide drop-shadow-lg">
              Ceasurile <span className="text-[#c9a962]">Premium</span>
            </h2>
            <p className="text-white/50 text-lg md:text-xl leading-relaxed mb-4">
              O colecție selectă de ceasuri premium, fiecare piesă fiind o
              combinație perfectă de design sofisticat și performanță
              impecabilă. Fiecare detaliu, de la cadran la brățară, este atent
              ales pentru a reflecta eleganța absolută și rafinamentul fără
              compromisuri.
            </p>
          </div>
          <Link
            href="/library/premium"
            className="flex-1 relative w-full h-80 md:h-96 rounded-3xl overflow-hidden shadow-2xl group"
          >
            <Image
              src="/images/premium-watches.png"
              alt="Premium watches"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
          </Link>
        </div>

        {/* CLASSIC */}
        <div className="flex flex-col md:flex-row-reverse items-center gap-16">
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-white font-serif text-5xl md:text-6xl mb-6 tracking-wide drop-shadow-lg">
              Ceasurile <span className="text-[#c9a962]">Clasice</span>
            </h2>
            <p className="text-white/50 text-lg md:text-xl leading-relaxed mb-4">
              Ceasurile clasice sunt simbolul rafinamentului și al eleganței
              atemporale. Fiecare model reflectă tradiția și măiestria
              artizanilor ceasornicari, fiind concepute să reziste testului
              timpului și să completeze orice ținută cu stil și distincție.
            </p>
          </div>
          <Link
            href="/library/classic"
            className="flex-1 relative w-full h-80 md:h-96 rounded-3xl overflow-hidden shadow-2xl group"
          >
            <Image
              src="/images/classic-mechanism.png"
              alt="Classic watches"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
          </Link>
        </div>

        {/* SPORT */}
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-white font-serif text-5xl md:text-6xl mb-6 tracking-wide drop-shadow-lg">
              Ceasurile <span className="text-[#c9a962]">Sport</span>
            </h2>
            <p className="text-white/50 text-lg md:text-xl leading-relaxed mb-4">
              Ceasurile sport sunt create pentru performanță, durabilitate și
              aventură. Materialele rezistente, designul ergonomic și
              funcționalitățile precise le fac ideale pentru un stil de viață
              activ, fără a compromite stilul și eleganța.
            </p>
          </div>
          <Link
            href="/library/gifts"
            className="flex-1 relative w-full h-80 md:h-80 rounded-3xl overflow-hidden shadow-2xl group"
          >
            <Image
              src="/images/gifts-box.png"
              alt="Sport watches"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
          </Link>
        </div>
      </section>

      {/* Decorative accents */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-80 h-80 bg-[#c9a962]/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-[-10%] right-[-10%] w-80 h-80 bg-[#c9a962]/10 rounded-full blur-2xl animate-pulse-slow" />
      </div>
    </main>
  );
}
