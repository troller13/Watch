export function Footer() {
  return (
    <footer className="bg-[#0a0a0a] py-12 flex flex-col items-center justify-center border-t border-white/10">
      {/* Logo */}
      <div className="flex flex-col items-center border border-white/20 px-6 py-3 mb-6">
        <span className="text-white text-xl tracking-[0.3em] font-serif">TIME</span>
        <span className="text-[#c9a962] text-[10px] tracking-[0.4em] font-sans italic">VAULT</span>
      </div>
      
      {/* Copyright */}
      <p className="text-white/60 text-sm">
        © 2024 — Copyright
      </p>
      <p className="text-white/60 text-sm">
        All Rights reserved
      </p>
    </footer>
  )
}
