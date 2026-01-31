"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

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

      {/* Header (apare fin) */}
      <motion.header
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 flex items-center justify-between px-6 lg:px-12 py-4"
      >
        <Link href="/">
          <motion.div
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col items-center border border-white/30 px-4 py-2 cursor-pointer"
          >
            <span className="text-white text-lg tracking-[0.25em] font-serif">
              TIME
            </span>
            <span className="text-[#c9a962] text-[9px] tracking-[0.35em] italic">
              VAULT
            </span>
          </motion.div>
        </Link>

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
            href="/contact"
            className="text-white/70 hover:text-white transition"
          >
            Contact
          </Link>
        </nav>
      </motion.header>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-32 relative z-10 flex flex-col gap-32">
        {/* PREMIUM */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="flex flex-col md:flex-row items-center gap-16"
        >
          <div className="flex-1 text-center md:text-left">
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-white font-serif text-5xl md:text-6xl mb-6 tracking-wide drop-shadow-lg"
            >
              Ceasurile <span className="text-[#c9a962]">Premium</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.85, delay: 0.1, ease: "easeOut" }}
              className="text-white/50 text-lg md:text-xl leading-relaxed mb-4"
            >
              O colecție selectă de ceasuri premium, fiecare piesă fiind o
              combinație perfectă de design sofisticat și performanță
              impecabilă. Fiecare detaliu, de la cadran la brățară, este atent
              ales pentru a reflecta eleganța absolută și rafinamentul fără
              compromisuri.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="flex-1 w-full"
          >
            <Link
              href="/library/premium"
              className="relative block w-full h-80 md:h-96 rounded-3xl overflow-hidden shadow-2xl group"
            >
              <Image
                src="/images/premium-watches.png"
                alt="Premium watches"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
              {/* glow subtil */}
              <div className="absolute -bottom-10 -left-10 w-56 h-56 bg-[#c9a962]/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            </Link>
          </motion.div>
        </motion.div>

        {/* CLASSIC */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="flex flex-col md:flex-row-reverse items-center gap-16"
        >
          <div className="flex-1 text-center md:text-left">
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-white font-serif text-5xl md:text-6xl mb-6 tracking-wide drop-shadow-lg"
            >
              Ceasurile <span className="text-[#c9a962]">Clasice</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.85, delay: 0.1, ease: "easeOut" }}
              className="text-white/50 text-lg md:text-xl leading-relaxed mb-4"
            >
              Ceasurile clasice sunt simbolul rafinamentului și al eleganței
              atemporale. Fiecare model reflectă tradiția și măiestria
              artizanilor ceasornicari, fiind concepute să reziste testului
              timpului și să completeze orice ținută cu stil și distincție.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="flex-1 w-full"
          >
            <Link
              href="/library/classic"
              className="relative block w-full h-80 md:h-96 rounded-3xl overflow-hidden shadow-2xl group"
            >
              <Image
                src="/images/classic-mechanism.png"
                alt="Classic watches"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
              <div className="absolute -top-10 -right-10 w-56 h-56 bg-[#c9a962]/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            </Link>
          </motion.div>
        </motion.div>

        {/* SPORT */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="flex flex-col md:flex-row items-center gap-16"
        >
          <div className="flex-1 text-center md:text-left">
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-white font-serif text-5xl md:text-6xl mb-6 tracking-wide drop-shadow-lg"
            >
              Cadouri <span className="text-[#c9a962]">Personalizate</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.85, delay: 0.1, ease: "easeOut" }}
              className="text-white/50 text-lg md:text-xl leading-relaxed mb-4"
            >
              „Oferă eleganță până în cel mai mic detaliu. Cutia noastră de lux
              protejează și prezintă ceasul într-un mod rafinat, transformând
              fiecare cadou într-o experiență memorabilă.”
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="flex-1 w-full"
          >
            <Link
              href="/library/gifts"
              className="relative block w-full h-80 md:h-80 rounded-3xl overflow-hidden shadow-2xl group"
            >
              <Image
                src="/images/gifts-box.png"
                alt="Sport watches"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
              <div className="absolute -bottom-10 -right-10 w-56 h-56 bg-[#c9a962]/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Decorative accents */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-80 h-80 bg-[#c9a962]/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-[-10%] right-[-10%] w-80 h-80 bg-[#c9a962]/10 rounded-full blur-2xl animate-pulse-slow" />
      </div>
    </main>
  );
}
