"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function Contact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="contact" ref={ref} className="relative py-32 px-6 overflow-hidden">
      {/* Dramatic glow bg */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(0,80,200,0.12) 0%, transparent 70%)" }} />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(0,191,255,0.3)] to-transparent" />

      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-[#00BFFF] animate-pulse" />
          <span className="font-mono text-xs tracking-widest text-[#00BFFF] uppercase">Available Now</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-[clamp(3rem,9vw,7rem)] leading-tight text-white mb-6"
        >
          READY TO MAKE
          <br />
          <span style={{
            background: "linear-gradient(135deg, #00BFFF 0%, #60DFFF 50%, #0080FF 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            filter: "drop-shadow(0 0 30px rgba(0,191,255,0.4))",
          }}>
            SOMETHING GREAT?
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-white/50 text-lg md:text-xl leading-relaxed mb-12 max-w-2xl mx-auto"
        >
          Whether you need a one-off video or a long-term editing partner — I'm ready.
          Let's discuss your project and get moving within 24 hours.
        </motion.p>

        {/* Main CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-wrap gap-4 justify-center mb-16"
        >
          <a
            href="mailto:judechimaobi10@gmail.com"
            className="btn-solid px-8 py-5 rounded-full font-mono text-sm tracking-widest text-white font-bold uppercase flex items-center gap-3"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Send an Email
          </a>
          <a
            href="https://wa.me/2348100201257"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glow px-8 py-5 rounded-full font-mono text-sm tracking-widest text-[#00BFFF] font-bold uppercase flex items-center gap-3"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.114.551 4.1 1.514 5.829L.057 23.985l6.304-1.428A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.932 0-3.732-.525-5.271-1.435l-.371-.221-3.875.879.894-3.778-.242-.389A9.964 9.964 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
            </svg>
            WhatsApp Me
          </a>
          <a
            href="tel:+2348100201257"
            className="btn-glow px-8 py-5 rounded-full font-mono text-sm tracking-widest text-[#00BFFF] font-bold uppercase flex items-center gap-3"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            Call Me
          </a>
        </motion.div>

        {/* Contact info cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="grid sm:grid-cols-3 gap-4"
        >
          {[
            { label: "Email", value: "judechimaobi10@gmail.com", href: "mailto:judechimaobi10@gmail.com" },
            { label: "WhatsApp", value: "+234 810 020 1257", href: "https://wa.me/2348100201257" },
            { label: "Phone", value: "+234 810 020 1257", href: "tel:+2348100201257" },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="glass rounded-2xl px-5 py-6 group hover:border-[rgba(0,191,255,0.3)] transition-all duration-300 text-left"
            >
              <div className="font-mono text-[10px] tracking-widest text-white/30 uppercase mb-2">{item.label}</div>
              <div className="font-mono text-sm text-[#00BFFF] group-hover:text-white transition-colors break-all">{item.value}</div>
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
