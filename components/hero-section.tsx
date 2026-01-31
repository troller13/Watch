"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { FloatingParticles } from "@/components/FloatingParticles";

export function HeroSection() {
  // ✅ subtle parallax on scroll
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 600], [0, 90]); // mișcare mică
  const bgScale = useTransform(scrollY, [0, 600], [1, 1.06]); // zoom subtil

  return (
    <section className="relative min-h-screen bg-[#0a0a0a] overflow-hidden">
      {/* Background */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.5, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <Image
          src="/images/hero-watch-clean.png"
          alt="Luxury watch"
          fill
          priority
          className="object-cover object-right"
        />
        <div className="absolute inset-0 bg-black/65" />
      </motion.div>

      {/* ✅ Particles ABOVE background */}
      <div className="absolute inset-0 z-[3] pointer-events-none">
        <FloatingParticles count={80} opacity={1} />
      </div>

      {/* Overlays ABOVE particles */}
      <div className="absolute inset-0 z-[2] pointer-events-none">
        <div className="lens-blur" />

        <motion.div
          animate={{ opacity: [0.05, 0.15, 0.05] }}
          transition={{ duration: 12, repeat: Infinity }}
          className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent mix-blend-screen"
        />

        <div
          className="absolute inset-0 opacity-10 mix-blend-lighten"
          style={{
            backgroundImage: "url('/images/smoke.jpg')",
            backgroundSize: "cover",
          }}
        />

        <motion.div
          initial={{ x: "-120%" }}
          animate={{ x: "120%" }}
          transition={{ duration: 3, ease: "easeInOut" }} // ✅ fără repeat
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12 mix-blend-screen"
        />
      </div>
      {/* Header */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="relative z-10 flex items-center justify-between px-6 lg:px-12 py-4"
      >
        <Link href="/">
          <motion.div
            whileHover={{ scale: 1.05 }}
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
          {[
            { label: "Despre noi", href: "/about" },
            { label: "Colecție", href: "/library" },
            { label: "Contact", href: "/contact" },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.15, ease: "easeOut" }}
            >
              <Link
                href={item.href}
                className="relative text-white/70 hover:text-white transition after:absolute after:left-0 after:-bottom-1 after:h-[1px] after:w-0 after:bg-[#c9a962] after:transition-all hover:after:w-full"
              >
                {item.label}
              </Link>
            </motion.div>
          ))}
        </nav>
      </motion.header>

      {/* Hero content */}
      <div className="relative z-10 flex items-center min-h-[80vh] px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6, ease: "easeOut" }}
          className="max-w-lg"
        >
          {/* ✅ luxury reveal */}
          <motion.h1
            initial={{
              opacity: 0,
              y: 16,
              filter: "blur(10px)",
              clipPath: "inset(0 0 100% 0)",
            }}
            animate={{
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              clipPath: "inset(0 0 0% 0)",
            }}
            transition={{ duration: 1.1, delay: 0.75, ease: "easeOut" }}
            className="font-serif text-white text-4xl lg:text-5xl italic"
          >
            PĂSTRÂND ELEGANȚA,
            <br />
            CAPTÂND TIMPUL
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.05, ease: "easeOut" }}
            className="text-white/50 mt-4"
          >
            Sărbătoriți fiecare moment în lux atemporal
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.2, ease: "easeOut" }}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="inline-block relative"
            >
              {/* ✅ subtle glow behind button */}
              <div className="pointer-events-none absolute -inset-4 rounded-full bg-[#c9a962]/15 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <Link
                href="/library"
                className="inline-block mt-6 px-6 py-2.5 bg-[#c9a962] text-black text-sm font-medium hover:bg-[#d4b872] transition"
              >
                Explorați acum
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* ✅ Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2 text-white/40"
      >
        <div className="w-6 h-10 rounded-full border border-white/25 flex items-start justify-center p-1">
          <motion.div
            animate={{ y: [0, 14, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-1 rounded-full bg-white/60"
          />
        </div>
        <span className="text-[10px] tracking-[0.35em] uppercase">Scroll</span>
      </motion.div>
    </section>
  );
}
