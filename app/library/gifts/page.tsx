"use client";

import Link from "next/link";
import { WatchCard } from "@/components/watch-card";
import { motion } from "framer-motion";

type Watch = {
  slug: string;
  name: string;
  price: string;
  type: "premium" | "sport" | "classic";
  color: string;
  image: string;
  features: {
    icon: "waterproof" | "sport" | "awards";
    label: string;
  }[];
};

const sportWatches: Watch[] = [
  {
    slug: "cutie-personalizata-2-litere",
    name: "Cutie personalizată 2 litere",
    price: "100 lei",
    type: "sport",
    color: "#4a3728",
    image: "/images/gift1.avif",
    features: [
      { icon: "waterproof", label: "Rezistent la apă" },
      { icon: "sport", label: "Făcut din piele" },
      { icon: "awards", label: "Elegant" },
    ],
  },
  {
    slug: "cutie-personalizata-1-litera",
    name: "Cutie personalizată 1 literă",
    price: "80 lei",
    type: "sport",
    color: "#1f4b6e",
    image: "/images/gift2.avif",
    features: [
      { icon: "waterproof", label: "Realizat din piele" },
      { icon: "sport", label: "Util" },
      { icon: "awards", label: "Făcut din dragoste" },
    ],
  },
  {
    slug: "cutie-de-lemn",
    name: "Cutie de lemn",
    price: "120 lei",
    type: "sport",
    color: "#5b3a29",
    image: "/images/gift3.avif",
    features: [
      { icon: "waterproof", label: "Rezistent" },
      { icon: "sport", label: "De lungă durată" },
      { icon: "awards", label: "Original" },
    ],
  },
];

export default function SportPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#08141c] via-[#0a0f14] to-black py-24 px-6 lg:px-12">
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
            { label: "PREMIUM", href: "/library/premium", active: false },
            { label: "CADOURI", href: "/library/gifts", active: true },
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

        {/* TITLE + DESC */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
          className="text-white text-5xl font-serif text-center mb-6"
        >
          Cutii personalizate
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, delay: 0.08, ease: "easeOut" }}
          className="text-white/45 text-center max-w-2xl mx-auto mb-20 leading-relaxed"
        >
          „Oferă eleganță până în cel mai mic detaliu. Cutia noastră de lux
          protejează și prezintă ceasul într-un mod rafinat, transformând
          fiecare cadou într-o experiență memorabilă.”
        </motion.p>

        {/* GRID – STAGGER */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {sportWatches.map((watch, i) => (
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
