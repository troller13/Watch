"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import type { Variants } from "framer-motion";
import { useScroll, useTransform } from "framer-motion";

const hourglassImages = [
  { src: "/images/hourglass.png", alt: "Featured hourglass 1" },
  { src: "/images/hourglass2.jpg", alt: "Featured hourglass 2" },
  { src: "/images/hourglass3.jpg", alt: "Featured hourglass 3" },
  { src: "/images/hourglass4.jpg", alt: "Featured hourglass 4" },
  { src: "/images/hourglass5.jpg", alt: "Featured hourglass 5" },
];

/* ================= ANIMATIONS ================= */
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: "easeOut" },
  },
};

const cardVariant: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (custom: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: custom * 0.15, duration: 0.9, ease: "easeOut" },
  }),
};

const textGlow: Variants = {
  rest: { letterSpacing: "0.15em" },
  hover: {
    letterSpacing: "0.3em",
    textShadow: "0px 0px 15px rgba(255,255,255,0.6)",
    transition: { duration: 0.35 },
  },
};

// ✅ optional: card hover micro lift
const cardHover: Variants = {
  rest: { y: 0 },
  hover: { y: -6, transition: { duration: 0.25, ease: "easeOut" } },
};

export function CategoriesSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // ✅ progress bar state (0..1)
  const [progress, setProgress] = useState(0);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number>(0);

  // ✅ parallax for carousel
  const { scrollY } = useScroll();
  const carouselY = useTransform(scrollY, [0, 800], [0, 40]);

  useEffect(() => {
    const intervalMs = 3000;

    // slide interval
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % hourglassImages.length);
      startRef.current = performance.now();
      setProgress(0);
    }, intervalMs);

    // progress animation (smooth)
    startRef.current = performance.now();
    const tick = () => {
      const now = performance.now();
      const t = Math.min(1, (now - startRef.current) / intervalMs);
      setProgress(t);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      clearInterval(interval);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <section className="bg-[#0a0a0a] overflow-hidden">
      {/* ================= CATEGORIES GRID ================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            href: "/library/premium",
            img: "/images/premium-watches.png",
            title: "PREMIUM",
          },
          {
            href: "/library/classic",
            img: "/images/classic-mechanism.png",
            title: "CLASSIC",
          },
          {
            href: "/library/gifts",
            img: "/images/gifts-box.png",
            title: "GIFTS",
            desc: "De la ceasuri atemporale la accesorii luxoase, descoperiți expresia perfectă a eleganței.",
          },
        ].map((item, i) => (
          <motion.div
            key={item.title}
            custom={i}
            variants={cardVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
          >
            <motion.div variants={cardHover} initial="rest" whileHover="hover">
              <Link
                href={item.href}
                className="group relative min-h-[180px] md:min-h-[220px] flex flex-col items-center justify-center overflow-hidden rounded-2xl"
              >
                {/* ✅ subtle gold glow frame on hover */}
                <div className="pointer-events-none absolute -inset-1 rounded-[18px] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100 bg-[#c9a962]/10" />

                {/* image */}
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                />

                {/* overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10 opacity-90" />

                {/* ✅ shine sweep */}
                <div className="pointer-events-none absolute inset-0">
                  <div className="absolute -left-[60%] top-0 h-full w-[55%] rotate-12 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 blur-sm transition-opacity duration-300 group-hover:opacity-100 group-hover:animate-shine" />
                </div>

                {/* text */}
                <motion.h3
                  variants={textGlow}
                  initial="rest"
                  whileHover="hover"
                  className="relative z-10 font-serif text-white text-xl md:text-2xl"
                >
                  {item.title}
                </motion.h3>

                {item.desc && (
                  <p className="relative z-10 text-white/60 mt-3 text-xs max-w-[220px] text-center opacity-0 translate-y-2 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    {item.desc}
                  </p>
                )}

                {/* ✅ bottom hairline */}
                <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-white/10" />
              </Link>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* ================= CAROUSEL SECTION ================= */}
      <motion.div
        style={{ y: carouselY }}
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        className="relative mt-24 h-[400px] md:h-[500px] lg:h-[600px] rounded-3xl overflow-hidden"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <Image
              src={hourglassImages[currentSlide].src}
              alt={hourglassImages[currentSlide].alt}
              fill
              className="object-cover"
            />
            {/* cinematic overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />
          </motion.div>
        </AnimatePresence>

        {/* ✅ progress bar (auto slide) */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/10 z-10">
          <motion.div
            className="h-full bg-white/60"
            style={{ width: `${progress * 100}%` }}
          />
        </div>

        {/* INDICATORS */}
        <div className="absolute top-1/2 right-6 -translate-y-1/2 flex flex-col gap-3 z-10">
          {hourglassImages.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setCurrentSlide(idx);
                startRef.current = performance.now();
                setProgress(0);
              }}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                idx === currentSlide
                  ? "bg-white scale-125"
                  : "border border-white/60"
              }`}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* BUTTON */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10"
        >
          <Link
            href="/library/premium"
            className="relative px-10 py-3 bg-white text-black text-sm tracking-widest rounded-full transition-all duration-500 hover:shadow-[0_0_30px_rgba(255,255,255,0.6)]"
          >
            Explorați mai multe
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
