"use client";

export default function Footer() {
  return (
    <footer className="relative border-t border-[rgba(0,191,255,0.08)] py-10 px-6">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, rgba(0,191,255,0.3), rgba(0,100,200,0.2))", border: "1px solid rgba(0,191,255,0.2)" }}>
            <span className="font-display text-sm text-white">JC</span>
          </div>
          <div>
            <p className="font-display text-base text-white tracking-widest">JUDE CHIMAOBI</p>
            <p className="font-mono text-[10px] tracking-widest text-white/30 uppercase">Professional Video Editor</p>
          </div>
        </div>

        <p className="font-mono text-[10px] tracking-widest text-white/25 uppercase text-center">
          © {new Date().getFullYear()} Jude Chimaobi · All rights reserved
        </p>

        <div className="flex gap-5">
          {[
            { label: "Email", href: "mailto:judechimaobi10@gmail.com" },
            { label: "WhatsApp", href: "https://wa.me/2348100201257" },
            { label: "Call", href: "tel:+2348100201257" },
          ].map((l) => (
            <a key={l.label} href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="font-mono text-xs tracking-widest text-white/30 hover:text-[#00BFFF] transition-colors uppercase">
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
