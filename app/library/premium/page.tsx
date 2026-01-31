"use client";

import Link from "next/link";
import { WatchCard } from "@/components/watch-card";
import { motion } from "framer-motion";

type Watch = {
  slug: string;
  name: string;
  price: string;
  type: "premium" | "classic" | "sport";
  color: string;
  image: string;
  features: {
    icon: "waterproof" | "sport" | "awards";
    label: string;
  }[];
};

const premiumWatches: Watch[] = [
  {
    slug: "poedagar-premium-stainless-steel",
    name: "POEDAGAR Premium Stainless Steel",
    price: "600 lei",
    type: "premium",
    color: "#c9a962",
    image: "/images/premium-watch.avif",
    features: [
      { icon: "waterproof", label: "Impermeabil" },
      { icon: "awards", label: "Făcut din quartz" },
      { icon: "sport", label: "Ceas de lux" },
    ],
  },
  {
    slug: "mens-stylish-quartz-watch",
    name: "Men's Stylish Quartz Watch",
    price: "700 lei",
    type: "premium",
    color: "#bfa76a",
    image: "/images/premium-watch2.avif",
    features: [
      { icon: "waterproof", label: "Impermeabil" },
      { icon: "awards", label: "Brand specializat" },
      { icon: "sport", label: "Eleganță" },
    ],
  },
  {
    slug: "wk-collection",
    name: "WK collection",
    price: "400 lei",
    type: "premium",
    color: "#a88f5a",
    image: "/images/premium-watch3.avif",
    features: [
      { icon: "sport", label: "Foarte ușor" },
      { icon: "awards", label: "Design exclusiv" },
      { icon: "waterproof", label: "Impermeabil" },
    ],
  },
];

export default function PremiumPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#0a0a0a] via-[#0f0f0f] to-black py-24 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}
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

            {/* ai zis că vrei /contact, nu #contact */}
            <Link
              href="/contact"
              className="text-white/70 hover:text-white transition"
            >
              Contact
            </Link>
          </nav>
        </motion.header>

        {/* CATEGORY TABS */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex justify-center gap-12 mb-20 text-sm tracking-[0.25em]"
        >
          {[
            { label: "PREMIUM", href: "/library/premium", active: true },
            { label: "CADOURI", href: "/library/gifts", active: false },
            { label: "CLASSIC", href: "/library/classic", active: false },
          ].map((item, i) =>
            item.active ? (
              <motion.span
                key={item.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.7 }}
                transition={{
                  duration: 0.55,
                  delay: 0.05 + i * 0.08,
                  ease: "easeOut",
                }}
                className="relative text-[#c9a962]"
              >
                {item.label}
                <span className="absolute left-0 -bottom-2 w-full h-[1px] bg-[#c9a962] animate-underline" />
              </motion.span>
            ) : (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.7 }}
                transition={{
                  duration: 0.55,
                  delay: 0.05 + i * 0.08,
                  ease: "easeOut",
                }}
              >
                <Link
                  href={item.href}
                  className="relative text-white/40 hover:text-white transition"
                >
                  {item.label}
                </Link>
              </motion.div>
            ),
          )}
        </motion.div>

        {/* TITLE + SUBTITLE */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
          className="text-white text-4xl md:text-5xl font-serif text-center mb-6"
        >
          Premium Collection
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, delay: 0.08, ease: "easeOut" }}
          className="text-white/50 text-center max-w-2xl mx-auto mb-20 leading-relaxed"
        >
          O selecție atent curatoriată de ceasuri excepționale, create pentru
          cei care apreciază exclusivitatea, măiestria mecanică și luxul
          autentic.
        </motion.p>

        {/* GRID – STAGGER */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {premiumWatches.map((watch, i) => (
            <motion.div
              key={watch.slug}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.75,
                ease: "easeOut",
                delay: i * 0.08,
              }}
              whileHover={{ y: -6 }}
            >
              <WatchCard watch={watch} />
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
