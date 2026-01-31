"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { Droplets, Dumbbell, Award } from "lucide-react";

type FeatureIconType = "waterproof" | "sport" | "awards";

type Watch = {
  slug: string;
  name: string;
  price: string;
  type: "premium" | "classic" | "sport";
  color: string;
  image: string;
  features: { icon: FeatureIconType; label: string }[];
};

function FeatureIcon({ type }: { type: FeatureIconType }) {
  switch (type) {
    case "waterproof":
      return <Droplets className="w-4 h-4" />;
    case "sport":
      return <Dumbbell className="w-4 h-4" />;
    case "awards":
      return <Award className="w-4 h-4" />;
  }
}

export function WatchCard({ watch }: { watch: Watch }) {
  // ✅ subtle 3D tilt
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  // max tilt ~ 6deg (subtil)
  const rotateY = useTransform(mx, [-0.5, 0.5], [-6, 6]);
  const rotateX = useTransform(my, [-0.5, 0.5], [6, -6]);

  function handleMove(e: React.MouseEvent<HTMLAnchorElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width; // 0..1
    const py = (e.clientY - rect.top) / rect.height; // 0..1
    mx.set(px - 0.5);
    my.set(py - 0.5);
  }

  function handleLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <motion.div
      style={{ perspective: 1000 }}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="relative"
      >
        {/* ✅ Glow background (appears on hover) */}
        <div
          className="pointer-events-none absolute -inset-1 rounded-3xl opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: `radial-gradient(500px circle at 50% 40%, ${watch.color}33, transparent 65%)`,
          }}
        />

        <motion.div
          className="relative rounded-3xl border border-white/10 bg-[#0b0b0b]/70 overflow-hidden shadow-2xl"
          style={{ transform: "translateZ(0px)" }}
        >
          <Link
            href={`/library/${watch.slug}`}
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
            className="group block"
          >
            {/* IMAGE */}
            <div className="relative h-64 w-full overflow-hidden">
              <Image
                src={watch.image}
                alt={watch.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* soft dark overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

              {/* ✅ Shine sweep */}
              <div className="pointer-events-none absolute inset-0">
                <div className="absolute -left-[60%] top-0 h-full w-[55%] rotate-12 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 blur-sm transition-opacity duration-300 group-hover:opacity-100 group-hover:animate-shine" />
              </div>

              {/* ✅ Tiny top highlight line */}
              <div className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-white/10" />
            </div>

            {/* CONTENT */}
            <div className="p-6">
              <p className="text-[10px] tracking-[0.35em] uppercase text-white/40 mb-3">
                {watch.type} collection
              </p>

              <h3 className="text-white font-serif text-xl mb-2">
                {watch.name}
              </h3>

              <div className="flex items-center justify-between mb-5">
                <span className="text-white/70 text-sm">{watch.price}</span>
                <span
                  className="text-[11px] tracking-widest px-3 py-1 rounded-full border border-white/10 text-white/60"
                  style={{
                    boxShadow: `0 0 0 1px ${watch.color}22 inset`,
                  }}
                >
                  VIEW
                </span>
              </div>

              <div className="flex gap-4 flex-wrap">
                {watch.features.slice(0, 3).map((f, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 text-white/55 text-xs"
                  >
                    <span
                      className="inline-flex items-center justify-center w-7 h-7 rounded-full border border-white/10"
                      style={{ boxShadow: `0 0 0 1px ${watch.color}22 inset` }}
                    >
                      <FeatureIcon type={f.icon} />
                    </span>
                    {f.label}
                  </div>
                ))}
              </div>
            </div>

            {/* ✅ Bottom glow accent */}
            <div
              className="pointer-events-none absolute -bottom-16 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{ backgroundColor: `${watch.color}22` }}
            />
          </Link>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
