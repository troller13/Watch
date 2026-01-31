"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

type Particle = {
  left: string;
  top: string;
  size: number;
  blur: number;
  duration: number;
  delay: number;
  drift: number;
};

function generateParticles(count: number): Particle[] {
  return Array.from({ length: count }).map(() => ({
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    size: 1 + Math.random() * 2.2,
    blur: 0.2 + Math.random() * 1.1,
    duration: 12 + Math.random() * 18,
    delay: Math.random() * 6,
    drift: (Math.random() - 0.5) * 55,
  }));
}

export function FloatingParticles({
  count = 28,
  opacity = 0.055,
}: {
  count?: number;
  opacity?: number;
}) {
  const [mounted, setMounted] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    setMounted(true);
    setParticles(generateParticles(count));
  }, [count]);

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-[#c9a962]
 mix-blend-screen
                     shadow-[0_0_12px_rgba(255,255,255,0.22)]"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            opacity,
            filter: `blur(${p.blur}px)`,
          }}
          animate={{
            y: [-10, -90, -10],
            x: [0, p.drift, 0],
            opacity: [opacity * 0.55, opacity, opacity * 0.55],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
