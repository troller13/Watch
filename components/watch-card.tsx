"use client";
import Link from "next/link";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Droplets, Dumbbell, Award } from "lucide-react";

// Tipuri iconițe
type FeatureIconType = "waterproof" | "sport" | "awards";

// Tipul unui ceas
export type Watch = {
  slug: string;
  name: string;
  price: string;
  type: "premium" | "sport" | "classic";
  color: string;
  image: string;
  features: {
    icon: FeatureIconType;
    label: string;
  }[];
};

// Componente pentru iconițe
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

// Background și glow per tip de ceas
const backgroundByType = {
  premium: "bg-gradient-to-br from-[#1a1a1a] via-[#0f0f0f] to-black",
  sport: "bg-gradient-to-br from-[#0f1a1f] via-[#0a0f14] to-black",
  classic: "bg-gradient-to-br from-[#1a1612] via-[#0f0c0a] to-black",
};

const glowByType = {
  premium: "group-hover:shadow-[0_0_80px_10px_rgba(201,169,98,0.25)]",
  sport: "group-hover:shadow-[0_0_80px_10px_rgba(80,160,200,0.25)]",
  classic: "group-hover:shadow-[0_0_80px_10px_rgba(180,140,90,0.25)]",
};

export function WatchCard({ watch }: { watch: Watch }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  // Fade-in la scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.2 },
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`
        group relative rounded-3xl overflow-hidden
        ${backgroundByType[watch.type]}
        ${glowByType[watch.type]}
        transition-all duration-700
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
      `}
    >
      {/* IMAGINE FULL-BLEED + VIEW DETAILS */}
      <Link
        href={`/library/${watch.slug}`}
        className="relative block h-[360px]"
      >
        <Image
          src={watch.image}
          alt={watch.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition" />

        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className="
              text-white text-sm tracking-widest
              border border-white/40 px-6 py-2
              opacity-0 translate-y-4
              group-hover:opacity-100 group-hover:translate-y-0
              transition-all duration-500
            "
          >
            VIEW DETAILS
          </span>
        </div>
      </Link>

      {/* CONTENT CEAS */}
      <div className="p-6 flex flex-col gap-6">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-white text-xl font-serif">{watch.name}</h3>
            <p className="text-white/50 text-sm">{watch.price}</p>
          </div>

          <Link
            href={`/library/${watch.slug}`}
            style={{ backgroundColor: watch.color }}
            className="px-4 py-1.5 text-xs rounded-full text-white hover:opacity-90 transition"
          >
            Cumpără
          </Link>
        </div>

        {/* FEATURE ICONS */}
        <div className="flex justify-center gap-10 pt-4 border-t border-white/10">
          {watch.features.map((f, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-1 text-white/60"
            >
              <FeatureIcon type={f.icon} />
              <span className="text-xs">{f.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
