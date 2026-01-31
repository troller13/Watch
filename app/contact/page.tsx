"use client";

import { Mail, Phone, Clock, MapPin } from "lucide-react";
import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#070709] px-4 py-16 md:py-24">
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0">
        {/* soft gradient blobs */}
        <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#c9a962]/20 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#8b1538]/25 blur-3xl" />

        {/* subtle grid */}
        <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] [background-size:54px_54px]" />

        {/* grain */}
        <div className="absolute inset-0 opacity-[0.08] mix-blend-overlay [background-image:url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22120%22 height=%22120%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22120%22 height=%22120%22 filter=%22url(%23n)%22 opacity=%220.35%22/%3E%3C/svg%3E')]" />
      </div>

      <div className="relative mx-auto max-w-6xl">
        {/* Heading */}
        <div className="mb-10 md:mb-14 text-center">
          <p className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs tracking-widest text-white/70">
            PREMIUM SUPPORT • 24/7
          </p>

          <h1 className="mt-5 text-3xl md:text-5xl font-serif tracking-tight text-white">
            Contactează-ne
          </h1>

          <p className="mt-4 text-sm md:text-base text-white/70 max-w-2xl mx-auto">
            Trimite-ne un mesaj și revenim rapid cu detalii. Totul confidențial,
            clar și profesionist.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <NavButton href="/">Acasă</NavButton>
            <NavButton href="/library">Colecție</NavButton>
            <NavButton href="/about">Despre noi</NavButton>
          </div>
        </div>

        {/* Card */}
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          {/* Form card */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.06] backdrop-blur-xl shadow-[0_30px_80px_rgba(0,0,0,0.55)]">
            <div className="p-6 md:p-10">
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <h2 className="text-xl md:text-2xl font-serif text-white">
                    Formular de contact
                  </h2>
                  <p className="mt-1 text-sm text-white/60">
                    Completează câmpurile de mai jos.
                  </p>
                </div>

                {/* small accent */}
                <div className="hidden md:block h-10 w-10 rounded-full border border-[#c9a962]/30 bg-[#c9a962]/10 shadow-[0_0_40px_rgba(201,169,98,0.15)]" />
              </div>

              <form
                action="https://formsubmit.co/dumitruarbuz9@gmail.com"
                method="POST"
                className="space-y-5"
              >
                {/* FormSubmit config */}
                <input type="hidden" name="_captcha" value="false" />
                <input
                  type="hidden"
                  name="_subject"
                  value="Mesaj nou de pe site"
                />
                <input type="hidden" name="_template" value="table" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Field
                    label="Prenume"
                    name="firstName"
                    placeholder="ex: Ion"
                    type="text"
                  />
                  <Field
                    label="Nume"
                    name="lastName"
                    placeholder="ex: Banari"
                    type="text"
                  />
                </div>

                <Field
                  label="Email"
                  name="email"
                  placeholder="ex: nume@gmail.com"
                  type="email"
                />

                <div className="space-y-2">
                  <label className="text-xs tracking-wide text-white/70">
                    Mesaj
                  </label>
                  <textarea
                    name="message"
                    rows={6}
                    placeholder="Scrie mesajul tău aici..."
                    required
                    className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white placeholder:text-white/35 outline-none transition
                               focus:border-[#c9a962]/50 focus:ring-2 focus:ring-[#c9a962]/20"
                  />
                </div>

                <button
                  type="submit"
                  className="group relative w-full overflow-hidden rounded-2xl bg-[#8b1538] px-6 py-4 text-sm font-semibold tracking-wide text-white
                             shadow-[0_20px_60px_rgba(139,21,56,0.35)] transition
                             hover:shadow-[0_24px_80px_rgba(139,21,56,0.55)] active:scale-[0.99]"
                >
                  {/* shine */}
                  <span className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100">
                    <span className="absolute -left-1/2 top-0 h-full w-1/2 rotate-12 bg-white/20 blur-xl" />
                  </span>
                  <span className="relative">Trimite mesajul</span>
                </button>

                <p className="text-xs text-white/45">
                  Prin trimitere accepți contactarea ta pe email.
                </p>
              </form>
            </div>
          </div>

          {/* Info card */}
          <aside className="rounded-3xl border border-white/10 bg-white/[0.06] backdrop-blur-xl shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
            <div className="p-6 md:p-10">
              <h3 className="text-lg md:text-xl font-serif text-white">
                Detalii rapide
              </h3>
              <p className="mt-2 text-sm text-white/60">
                Dacă preferi, ne poți contacta și direct.
              </p>

              <div className="mt-8 space-y-4">
                <InfoRow
                  icon={<Mail className="h-4 w-4" />}
                  title="Email"
                  value="dumitruarbuz9@gmail.com"
                />
                <InfoRow
                  icon={<Phone className="h-4 w-4" />}
                  title="Telefon"
                  value="+373 699 60 179"
                />
                <InfoRow
                  icon={<Clock className="h-4 w-4" />}
                  title="Program"
                  value="Luni–Duminică, 09:00–21:00"
                />
                <InfoRow
                  icon={<MapPin className="h-4 w-4" />}
                  title="Locație"
                  value="Chișinău, Moldova"
                />
              </div>

              <div className="mt-10 rounded-2xl border border-[#c9a962]/20 bg-black/30 p-5">
                <p className="text-sm text-white/70">
                  <span className="text-[#c9a962] font-semibold">
                    Răspuns rapid:
                  </span>{" "}
                  de obicei în 30–120 minute (în intervalul de lucru).
                </p>
              </div>

              <div className="mt-10">
                <p className="text-xs uppercase tracking-[0.22em] text-white/40">
                  Luxury • Secure • Professional
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

function Field({
  label,
  name,
  placeholder,
  type,
}: {
  label: string;
  name: string;
  placeholder: string;
  type: string;
}) {
  return (
    <div className="space-y-2">
      <label className="text-xs tracking-wide text-white/70">{label}</label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        required
        className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white placeholder:text-white/35 outline-none transition
                   focus:border-[#c9a962]/50 focus:ring-2 focus:ring-[#c9a962]/20"
      />
    </div>
  );
}

function InfoRow({
  icon,
  title,
  value,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-black/25 p-4">
      <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-xl border border-[#c9a962]/25 bg-[#c9a962]/10 text-[#c9a962]">
        {icon}
      </div>
      <div>
        <p className="text-xs uppercase tracking-widest text-white/45">
          {title}
        </p>
        <p className="mt-1 text-sm text-white/80">{value}</p>
      </div>
    </div>
  );
}
function NavButton({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="relative overflow-hidden rounded-full border border-white/15 bg-white/5 px-6 py-2 text-sm tracking-wide text-white/80
                 backdrop-blur-md transition
                 hover:border-[#c9a962]/40 hover:text-white
                 hover:shadow-[0_0_30px_rgba(201,169,98,0.25)]"
    >
      <span className="relative z-10">{children}</span>
      <span className="pointer-events-none absolute inset-0 opacity-0 transition hover:opacity-100">
        <span className="absolute -left-1/2 top-0 h-full w-1/2 rotate-12 bg-white/20 blur-xl" />
      </span>
    </Link>
  );
}
