"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const contacts = [
    { label: "Email", icon: "✉", href: "mailto:judechimaobi10@gmail.com", color: "#00BFFF" },
    { label: "WhatsApp", icon: "💬", href: "https://wa.me/2348100201257", color: "#25D366" },
    { label: "Call", icon: "📞", href: "tel:+2348100201257", color: "#00BFFF" },
  ];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-3"
        >
          {/* Expanded options */}
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="flex flex-col gap-2 items-end"
              >
                {contacts.map((c, i) => (
                  <motion.a
                    key={c.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 glass-strong px-4 py-3 rounded-full group hover:border-[rgba(0,191,255,0.4)] transition-all"
                    style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.4)" }}
                  >
                    <span className="font-mono text-xs tracking-widest text-white/60 group-hover:text-white transition-colors uppercase">
                      {c.label}
                    </span>
                    <span className="text-lg">{c.icon}</span>
                  </motion.a>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Main button */}
          <button
            onClick={() => setOpen(!open)}
            className="btn-solid w-14 h-14 rounded-full flex items-center justify-center text-white text-xl"
            style={{ boxShadow: "0 0 30px rgba(0,191,255,0.4), 0 4px 20px rgba(0,0,0,0.5)" }}
            aria-label="Contact options"
          >
            {open ? "✕" : "✉"}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
