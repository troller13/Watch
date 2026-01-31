"use client";

import Link from "next/link";
import { Instagram, Facebook, Youtube, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, ease: "easeOut" }}
      className="relative bg-[#070709] border-t border-white/10 overflow-hidden"
    >
      {/* background accents */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#c9a962]/15 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#8b1538]/15 blur-3xl" />
        <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] [background-size:64px_64px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-14">
        {/* Top */}
        <div className="grid gap-10 lg:grid-cols-3">
          {/* Brand */}
          <div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="inline-flex flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/5 px-7 py-5 backdrop-blur-md shadow-[0_20px_60px_rgba(0,0,0,0.55)]"
            >
              <span className="text-white text-xl tracking-[0.35em] font-serif">
                TIME
              </span>
              <span className="text-[#c9a962] text-[10px] tracking-[0.45em] font-sans italic">
                VAULT
              </span>
            </motion.div>

            <p className="mt-6 text-sm text-white/60 leading-relaxed max-w-sm">
              Preserving elegance, capturing time. Discover curated timepieces
              with a refined, premium experience.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <SocialIcon href="https://instagram.com" aria="Instagram">
                <Instagram className="h-4 w-4" />
              </SocialIcon>
            </div>
          </div>

          {/* Links */}
          <div className="grid gap-10 sm:grid-cols-2">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-white/50">
                Navigare
              </p>
              <motion.ul
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: 0.08,
                    },
                  },
                }}
                className="mt-4 space-y-3"
              >
                <FooterLink href="/">Acasă</FooterLink>
                <FooterLink href="/library">Colecție</FooterLink>
                <FooterLink href="/about">Despre noi</FooterLink>
                <FooterLink href="/contact">Contact</FooterLink>
              </motion.ul>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-white/50">
                Suport
              </p>
              <motion.ul
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: 0.08,
                    },
                  },
                }}
                className="mt-4 space-y-3"
              >
                <li className="text-sm text-white/70">
                  Email: dumitruarbuz9@gmail.com
                </li>
                <li className="text-sm text-white/70">
                  Telefon: +373 699 60 179
                </li>
                <li className="text-sm text-white/70">
                  Program: 09:00 – 21:00
                </li>
              </motion.ul>
            </div>
          </div>

          {/* Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="rounded-3xl border border-white/10 bg-white/[0.06] backdrop-blur-xl p-6 md:p-7 shadow-[0_20px_60px_rgba(0,0,0,0.45)]"
          >
            <p className="text-xs uppercase tracking-[0.22em] text-white/50">
              Newsletter
            </p>
            <h4 className="mt-3 text-lg font-serif text-white">
              Primește oferte & lansări
            </h4>
            <p className="mt-2 text-sm text-white/60">
              Abonează-te ca să primești noutăți premium (fără spam).
            </p>

            <div className="mt-5 flex items-center gap-3">
              <input
                type="email"
                placeholder="Email-ul tău"
                className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition
                           focus:border-[#c9a962]/50 focus:ring-2 focus:ring-[#c9a962]/20"
              />
              <button
                type="button"
                className="group relative shrink-0 rounded-2xl bg-[#c9a962] px-4 py-3 text-black font-semibold shadow-[0_18px_50px_rgba(201,169,98,0.25)]
                           transition hover:shadow-[0_22px_70px_rgba(201,169,98,0.35)] active:scale-[0.99]"
                aria-label="Subscribe"
              >
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </button>
            </div>

            <p className="mt-3 text-xs text-white/40">
              Prin abonare accepți primirea emailurilor de marketing.
            </p>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/55 text-sm">
            © {new Date().getFullYear()} TIME VAULT. All rights reserved.
          </p>

          <div className="flex items-center gap-6 text-xs text-white/45">
            <Link href="/terms" className="hover:text-white transition">
              Terms
            </Link>
            <Link href="/privacy" className="hover:text-white transition">
              Privacy
            </Link>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <motion.li
      variants={{
        hidden: { opacity: 0, x: -10 },
        visible: { opacity: 1, x: 0 },
      }}
      transition={{ duration: 0.4 }}
    >
      <Link
        href={href}
        className="text-sm text-white/70 hover:text-white transition inline-flex items-center gap-2"
      >
        <span className="h-[1px] w-3 bg-[#c9a962]/40" />
        {children}
      </Link>
    </motion.li>
  );
}

function SocialIcon({
  href,
  aria,
  children,
}: {
  href: string;
  aria: string;
  children: React.ReactNode;
}) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={aria}
      whileHover={{ scale: 1.1, rotate: 3 }}
      whileTap={{ scale: 0.95 }}
      className="h-10 w-10 rounded-2xl border border-white/15 bg-white/5 backdrop-blur-md flex items-center justify-center
                 text-white/70 transition hover:text-white hover:border-[#c9a962]/40
                 hover:shadow-[0_0_30px_rgba(201,169,98,0.22)]"
    >
      {children}
    </motion.a>
  );
}
