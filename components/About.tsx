"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const traits = [
  { icon: "⚡", title: "Fast Turnaround", desc: "24–72 hour delivery on most projects without sacrificing quality." },
  { icon: "🎬", title: "Story-First", desc: "Every cut, transition, and effect serves the narrative — not the other way around." },
  { icon: "📈", title: "Business-Minded", desc: "I edit for outcomes: views, retention, conversions, brand recall." },
  { icon: "🌍", title: "Remote-Ready", desc: "Async by default. Collaborated with brands across Nigeria, UK, US & Europe." },
];

const tools = [
  "Adobe Premiere Pro", "CapCut", "DaVinci Resolve",
  "After Effects", "Photoshop", "Audition",
];

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="about" ref={ref} className="relative py-32 px-6 overflow-hidden">
      {/* Bg glow */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(0,80,180,0.1) 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-4"
        >
          <div className="w-8 h-px bg-[#00BFFF]" />
          <span className="font-mono text-xs tracking-widest text-[#00BFFF] uppercase">About Me</span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display text-5xl md:text-7xl leading-tight text-white mb-6"
            >
              THE EDITOR
              <br />
              <span style={{
                background: "linear-gradient(135deg, #00BFFF, #0080FF)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>BEHIND THE CUT.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-white/60 text-lg leading-relaxed mb-6"
            >
              I'm <strong className="text-white">Jude Chimaobi</strong> — a professional video editor with{" "}
              <strong className="text-[#00BFFF]">8+ years</strong> of experience turning raw footage into
              polished, high-impact content that captures attention and drives results.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-white/60 text-lg leading-relaxed mb-10"
            >
              From YouTube channels to brand commercials, social media reels to corporate films —
              I've edited across every format and platform. My work gets watched, shared, and remembered.
            </motion.p>

            {/* Tools */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <p className="font-mono text-xs tracking-widest text-white/30 uppercase mb-3">Tools I Use</p>
              <div className="flex flex-wrap gap-2">
                {tools.map((tool) => (
                  <span
                    key={tool}
                    className="glass px-3 py-1.5 rounded-full font-mono text-xs text-[#00BFFF] tracking-wide"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right — traits grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {traits.map((trait, i) => (
              <motion.div
                key={trait.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
                className="glass rounded-2xl p-6 gloss relative overflow-hidden group hover:border-[rgba(0,191,255,0.3)] transition-all duration-300"
              >
                <div className="text-3xl mb-3">{trait.icon}</div>
                <h3 className="font-display text-xl text-white mb-2 tracking-wide">{trait.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{trait.desc}</p>
                {/* Hover glow */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: "radial-gradient(ellipse at top left, rgba(0,191,255,0.06), transparent 60%)" }} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 glass rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <div>
            <p className="font-display text-2xl text-white tracking-wide">Ready to work together?</p>
            <p className="text-white/50 text-sm mt-1">Let's turn your vision into a video that converts.</p>
          </div>
          <div className="flex gap-3 shrink-0">
            <a href="mailto:judechimaobi10@gmail.com"
              className="btn-glow px-6 py-3 rounded-full font-mono text-xs tracking-widest text-[#00BFFF] uppercase font-bold">
              Email Me
            </a>
            <a href="https://wa.me/2348100201257" target="_blank" rel="noopener noreferrer"
              className="btn-solid px-6 py-3 rounded-full font-mono text-xs tracking-widest text-white uppercase font-bold">
              WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
