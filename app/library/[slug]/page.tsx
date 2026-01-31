"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Droplets, Dumbbell, Award } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

/* ================= TYPES ================= */

type FeatureIconType = "waterproof" | "sport" | "awards";

type Watch = {
  slug: string;
  name: string;
  price: string;
  type: "premium" | "sport" | "classic";
  color: string;
  image: string;
  images?: string[];
  features: {
    icon: FeatureIconType;
    label: string;
  }[];
};

/* ================= DATA ================= */

const watches: Watch[] = [
  // PREMIUM
  {
    slug: "poedagar-premium-stainless-steel",
    name: "POEDAGAR Premium Stainless Steel",
    price: "600 lei",
    type: "premium",
    color: "#c9a962",
    image: "/images/premium-watch.avif",
    images: [
      "/images/premium-watch.avif",
      "/images/premium-watch(2).avif",
      "/images/premium-watch(3).avif",
    ],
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
    images: [
      "/images/premium-watch2.avif",
      "/images/premium-watch2(2).avif",
      "/images/premium-watch2(3).avif",
    ],
    features: [
      { icon: "waterproof", label: "Impermeabil" },
      { icon: "awards", label: "Elegant design" },
      { icon: "sport", label: "Daily luxury" },
    ],
  },
  {
    slug: "wk-collection",
    name: "WK collection",
    price: "400 lei",
    type: "premium",
    color: "#a88f5a",
    image: "/images/premium-watch3.avif",
    images: [
      "/images/premium-watch3.avif",
      "/images/premium-watch3(2).avif",
      "/images/premium-watch3(3).avif",
    ],
    features: [
      { icon: "sport", label: "Foarte ușor" },
      { icon: "awards", label: "Design exclusiv" },
      { icon: "waterproof", label: "Impermeabil" },
    ],
  },

  // CLASSIC
  {
    slug: "poedagar-classic-watch",
    name: "Poedagar Classic Watch",
    price: "500 lei",
    type: "classic",
    color: "#3a2c23",
    image: "/images/classic-watch.avif",
    images: [
      "/images/classic-watch.avif",
      "/images/classic-watch(2).avif",
      "/images/classic-watch(3).avif",
    ],
    features: [
      { icon: "waterproof", label: "Rezistent la apă" },
      { icon: "awards", label: "Făcut din piele" },
      { icon: "awards", label: "Elegant" },
    ],
  },
  {
    slug: "chronos-time",
    name: "Chronos Time",
    price: "600 lei",
    type: "classic",
    color: "#2e2620",
    image: "/images/classic-watch2.avif",
    images: [
      "/images/classic-watch2.avif",
      "/images/classic-watch2(2).avif",
      "/images/classic-watch2(3).avif",
    ],
    features: [
      { icon: "awards", label: "Făcut de mână" },
      { icon: "awards", label: "Finisit cu lux" },
      { icon: "waterproof", label: "Rezistent zilnic" },
    ],
  },
  {
    slug: "Fourron-black",
    name: "Fourron Black",
    price: "700 lei",
    type: "classic",
    color: "#4a3b2f",
    image: "/images/classic-watch3.avif",
    images: [
      "/images/classic-watch3.avif",
      "/images/classic-watch3(2).avif",
      "/images/classic-watch3(3).avif",
    ],
    features: [
      { icon: "awards", label: "Elegant" },
      { icon: "awards", label: "Design legendar" },
      { icon: "waterproof", label: "Rezistent la apă" },
    ],
  },
  // Cadouri
  {
    slug: "cutie-personalizata-2-litere",
    name: "Cutie personalizată 2 litere",
    price: "100 lei",
    type: "sport",
    color: "#4a3728",
    image: "/images/gift1.avif",
    images: [
      "/images/gift1.avif",
      "/images/gift(2).avif",
      "/images/gift(3).avif",
    ],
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
    images: [
      "/images/gift2.avif",
      "/images/gift2(2).avif",
      "/images/gift2(3).avif",
    ],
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
    images: [
      "/images/gift3.avif",
      "/images/gift3(2).avif",
      "/images/gift3(3).avif",
    ],
    features: [
      { icon: "waterproof", label: "Resitent" },
      { icon: "sport", label: "De lungă durată" },
      { icon: "awards", label: "Original" },
    ],
  },
];

/* ================= ICON ================= */

function FeatureIcon({ type }: { type: FeatureIconType }) {
  switch (type) {
    case "waterproof":
      return <Droplets className="w-5 h-5" />;
    case "sport":
      return <Dumbbell className="w-5 h-5" />;
    case "awards":
      return <Award className="w-5 h-5" />;
  }
}

/* ================= PAGE ================= */

export default function WatchPage() {
  const { slug } = useParams<{ slug: string }>();
  const watch = watches.find((w) => w.slug === slug);

  const images = watch?.images || [];
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [buyOpen, setBuyOpen] = useState(false);

  /* ESC CLOSE */
  useEffect(() => {
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightbox(false);
        setBuyOpen(false);
      }
    };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);

  if (!watch) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Watch not found
      </div>
    );
  }

  return (
    <main
      className="min-h-screen px-6 lg:px-20 py-24 text-white"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('/images/background-watch.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
        {/* ================= LEFT: GALLERY ================= */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="space-y-6"
        >
          {/* MAIN IMAGE */}
          <motion.div
            onClick={() => setLightbox(true)}
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.35 }}
            className="relative h-[520px] rounded-3xl overflow-hidden cursor-zoom-in group"
          >
            <Image
              src={images[index]}
              alt={watch.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition" />
            <span className="absolute inset-0 flex items-center justify-center text-sm tracking-widest opacity-0 group-hover:opacity-100 transition">
              Vezi
            </span>
          </motion.div>

          {/* THUMBNAILS */}
          <div className="flex gap-4">
            {images.map((img, i) => (
              <motion.button
                key={i}
                onClick={() => setIndex(i)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className={`relative w-24 h-24 rounded-xl overflow-hidden border ${
                  index === i ? "border-[#c9a962]" : "border-white/20"
                }`}
              >
                <Image src={img} alt="" fill className="object-cover" />
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* ================= RIGHT: DETAILS ================= */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.05 }}
        >
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-[#c9a962] text-xs tracking-[0.35em] uppercase mb-4"
          >
            {watch.type} collection
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.05 }}
            className="text-4xl md:text-5xl font-serif mb-6"
          >
            {watch.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.85, ease: "easeOut", delay: 0.1 }}
            className="text-white/50 leading-relaxed mb-10"
          >
            O piesă de orologerie creată pentru cei care apreciază detaliile
            fine, rafinamentul și excelența mecanică. Design atemporal,
            materiale premium și prezență impunătoare.
          </motion.p>

          <div className="flex gap-8 mb-12">
            {watch.features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{
                  duration: 0.6,
                  ease: "easeOut",
                  delay: 0.15 + i * 0.08,
                }}
                className="flex items-center gap-3 text-white/70"
              >
                <FeatureIcon type={f.icon} />
                <span className="text-sm">{f.label}</span>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.75, ease: "easeOut", delay: 0.2 }}
            className="flex items-center gap-8"
          >
            <span className="text-2xl font-serif">{watch.price}</span>

            <motion.button
              onClick={() => setBuyOpen(true)}
              style={{ backgroundColor: watch.color }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="px-10 py-3 rounded-full text-black font-medium hover:opacity-90 transition"
            >
              Cumpără acum
            </motion.button>
          </motion.div>

          <Link
            href="/library"
            className="block mt-10 text-white/40 hover:text-white transition text-sm"
          >
            ← Înapoi la colecție
          </Link>
        </motion.div>
      </div>

      {/* ================= CINEMATIC LIGHTBOX SLIDER ================= */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center"
            onClick={() => setLightbox(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <motion.div
              className="relative w-full max-w-6xl h-[80vh]"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 10 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <Image
                src={images[index]}
                alt=""
                fill
                className="object-contain"
              />

              {/* CLOSE */}
              <button
                onClick={() => setLightbox(false)}
                className="absolute top-6 right-6 text-4xl text-white"
              >
                ×
              </button>

              {/* NAV */}
              <button
                onClick={() =>
                  setIndex((index - 1 + images.length) % images.length)
                }
                className="absolute left-6 top-1/2 text-4xl"
              >
                ‹
              </button>

              <button
                onClick={() => setIndex((index + 1) % images.length)}
                className="absolute right-6 top-1/2 text-4xl"
              >
                ›
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= BUY MODAL ================= */}
      <AnimatePresence>
        {buyOpen && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center"
            onClick={() => setBuyOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <motion.div
              className="relative w-full max-w-xl bg-[#0b0b0b] border border-white/10 rounded-3xl p-10"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 10 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              {/* CLOSE */}
              <button
                onClick={() => setBuyOpen(false)}
                className="absolute top-4 right-5 text-3xl text-white/60 hover:text-white transition"
              >
                ×
              </button>

              <p className="text-[#c9a962] text-xs tracking-[0.35em] uppercase mb-3 text-center">
                Vei fi contactat de noi cât de curând posibil
              </p>

              <h2 className="text-2xl font-serif text-center mb-8">
                Comandă pentru {watch.name}
              </h2>

              <form
                action="https://formsubmit.co/dumitruarbuz9@gmail.com"
                method="POST"
                className="space-y-6"
              >
                <input
                  type="hidden"
                  name="_subject"
                  value={`Comandă nouă – ${watch.name}`}
                />
                <input type="hidden" name="_template" value="table" />
                <input type="hidden" name="_captcha" value="false" />

                <input
                  type="text"
                  name="Nume"
                  required
                  placeholder="Nume complet"
                  className="w-full bg-transparent border-b border-white/20 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-[#c9a962]"
                />

                <input
                  type="email"
                  name="Email"
                  required
                  placeholder="Email"
                  className="w-full bg-transparent border-b border-white/20 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-[#c9a962]"
                />

                <input
                  type="tel"
                  name="Telefon"
                  required
                  placeholder="Telefon"
                  className="w-full bg-transparent border-b border-white/20 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-[#c9a962]"
                />

                <textarea
                  name="Mesaj"
                  placeholder={`Sunt interesat de ${watch.name}`}
                  className="w-full bg-transparent border border-white/20 rounded-xl p-4 text-white placeholder:text-white/40 focus:outline-none focus:border-[#c9a962]"
                  rows={4}
                />

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  className="w-full mt-6 py-3 rounded-full text-black font-medium tracking-wide"
                  style={{ backgroundColor: watch.color }}
                >
                  Trimite cererea
                </motion.button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
