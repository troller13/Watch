"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: "easeOut" },
  },
};

const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.9, ease: "easeOut" },
  },
};

const fadeRight: Variants = {
  hidden: { opacity: 0, x: 30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.9, ease: "easeOut" },
  },
};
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

      {/* Header navigabil (apare la scroll) */}
      <motion.header
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex items-center justify-between px-6 lg:px-12 py-4"
      >
        {/* Logo */}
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
      </motion.header>

      {/* Conținutul principal */}
      <section className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 px-6 lg:px-12 py-24 relative z-10">
        {/* Left Text (apare la scroll) */}
        <motion.div
          className="flex-1 text-center lg:text-left"
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
        >
          <motion.h2
            variants={fadeUp}
            className="text-white font-serif text-5xl md:text-6xl mb-6 tracking-wide drop-shadow-lg"
          >
            Despre <span className="text-[#c9a962]">Noi</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-white/50 mb-6 text-lg md:text-xl leading-relaxed"
          >
            La <span className="text-[#c9a962] font-medium">Time Vault</span>,
            ne dedicăm pasiunii pentru ceasuri de lux și atenției pentru
            detaliu. Fiecare piesă din colecția noastră este selectată cu grijă
            pentru a aduce eleganță și rafinament în fiecare moment al vieții
            tale.
          </motion.p>

          <motion.p
            variants={fadeUp}
            transition={{ delay: 0.1 }}
            className="text-white/40 text-sm md:text-base"
          >
            Fie că ești pasionat de ceasuri{" "}
            <span className="text-[#c9a962]">clasice</span>,{" "}
            <span className="text-[#c9a962]">sport</span> sau{" "}
            <span className="text-[#c9a962]">premium</span>, noi îți oferim
            experiența unui timp păstrat cu stil.
          </motion.p>
        </motion.div>

        {/* Right Image (apare la scroll) */}
        <motion.div
          className="flex-1 relative w-full h-80 md:h-96 lg:h-[32rem]"
          variants={fadeRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-0"
          >
            <Image
              src="/images/about-usR.jpg"
              alt="Luxury watch closeup"
              fill
              className="object-cover rounded-3xl shadow-2xl"
            />
          </motion.div>

          {/* Glow effect (pulse la scroll) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.0, ease: "easeOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-[#c9a962]/10 rounded-full blur-3xl pointer-events-none"
          />
        </motion.div>
      </section>

      {/* Decorative accents (apar la scroll, discret) */}
      <motion.div
        className="absolute top-0 left-0 w-full h-full pointer-events-none"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.2 }}
      >
        <div className="absolute top-[-15%] left-[-10%] w-80 h-80 bg-[#c9a962]/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-[-15%] right-[-10%] w-80 h-80 bg-[#c9a962]/10 rounded-full blur-2xl animate-pulse-slow" />
        <div className="absolute top-1/4 right-0 w-[2px] h-[300px] bg-white/5 rotate-12" />
        <div className="absolute bottom-1/3 left-0 w-[2px] h-[200px] bg-white/5 -rotate-12" />
      </motion.div>
    </main>
  );
}
