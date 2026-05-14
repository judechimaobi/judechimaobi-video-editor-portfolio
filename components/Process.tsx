"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useRef } from "react";

const steps = [
  {
    num: "01",
    title: "Discovery Call",
    desc: "We align on the vision, goals, format, and audience. I ask the right questions so every cut serves a purpose.",
    duration: "30 min",
    icon: "🎯",
  },
  {
    num: "02",
    title: "Brief & Assets",
    desc: "You share your footage, brand guidelines, references, and deadline. I review everything and confirm scope.",
    duration: "Same day",
    icon: "📁",
  },
  {
    num: "03",
    title: "Rough Cut",
    desc: "I deliver a first assembly — structure, pacing, narrative arc. You see the skeleton before the polish.",
    duration: "24–48 hrs",
    icon: "✂",
  },
  {
    num: "04",
    title: "Feedback Round",
    desc: "You review and share feedback. I implement all revisions with precision — no lost in translation.",
    duration: "1–2 rounds",
    icon: "💬",
  },
  {
    num: "05",
    title: "Final Grade & Mix",
    desc: "Color grading, sound mixing, motion graphics, captions — everything locked for final delivery.",
    duration: "12–24 hrs",
    icon: "🎨",
  },
  {
    num: "06",
    title: "Delivery",
    desc: "Final export in your preferred format and resolution. Platform-optimized. Ready to publish.",
    duration: "Instant",
    icon: "🚀",
  },
];

export default function Process() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollTo = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir === "left" ? -360 : 360, behavior: "smooth" });
  };

  return (
    <section id="process" ref={ref} className="relative py-32 overflow-hidden">
      {/* Bg */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 80% 50% at 50% 100%, rgba(0,60,160,0.08) 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto px-6 mb-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-4"
        >
          <div className="w-8 h-px bg-[#00BFFF]" />
          <span className="font-mono text-xs tracking-widest text-[#00BFFF] uppercase">How I Work</span>
        </motion.div>

        <div className="flex items-end justify-between gap-6">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-5xl md:text-7xl leading-tight text-white"
          >
            MY
            <br />
            <span style={{
              background: "linear-gradient(135deg, #00BFFF, #0080FF)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>PROCESS.</span>
          </motion.h2>

          {/* Arrows */}
          <div className="flex gap-3 mb-4">
            <button onClick={() => scrollTo("left")}
              className="btn-glow w-12 h-12 rounded-full flex items-center justify-center text-[#00BFFF]">
              ←
            </button>
            <button onClick={() => scrollTo("right")}
              className="btn-glow w-12 h-12 rounded-full flex items-center justify-center text-[#00BFFF]">
              →
            </button>
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="font-mono text-xs tracking-widest text-white/30 mt-2 uppercase"
        >
          ← Scroll through each step
        </motion.p>
      </div>

      {/* Horizontal timeline */}
      <div
        ref={scrollRef}
        className="h-scroll-container flex gap-0 pb-8"
      >
        {/* Spacer */}
        <div className="shrink-0 w-6 md:w-[calc(max(24px,(100vw-1280px)/2))]" />

        {steps.map((step, i) => (
          <motion.div
            key={step.num}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 + i * 0.1 }}
            className="h-scroll-item flex items-stretch"
          >
            <div className="flex flex-col w-[300px] md:w-[340px]">
              {/* Connector line */}
              <div className="flex items-center mb-6">
                <div className="w-4 h-4 rounded-full border-2 border-[#00BFFF] bg-[#020B18] flex-shrink-0 relative"
                  style={{ boxShadow: "0 0 12px rgba(0,191,255,0.6)" }}>
                  <div className="absolute inset-[3px] rounded-full bg-[#00BFFF]" />
                </div>
                {i < steps.length - 1 && (
                  <div className="flex-1 h-px mx-0"
                    style={{ background: "linear-gradient(90deg, rgba(0,191,255,0.5), rgba(0,191,255,0.1))" }} />
                )}
              </div>

              {/* Card */}
              <div className="glass rounded-2xl p-6 mr-5 gloss relative overflow-hidden group flex-1
                hover:border-[rgba(0,191,255,0.3)] transition-all duration-300">
                {/* Hover glow */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                  style={{ background: "radial-gradient(ellipse at top left, rgba(0,191,255,0.06), transparent)" }} />

                <div className="flex items-start justify-between mb-4">
                  <span className="text-2xl">{step.icon}</span>
                  <div className="text-right">
                    <div className="font-mono text-[10px] tracking-widest text-white/20">{step.num}</div>
                    <div className="glass px-2 py-0.5 rounded-full font-mono text-[10px] tracking-widest text-[#00BFFF] mt-1">
                      {step.duration}
                    </div>
                  </div>
                </div>

                <h3 className="font-display text-2xl text-white tracking-wide mb-2">{step.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>
              </div>
            </div>
          </motion.div>
        ))}

        {/* Spacer */}
        <div className="shrink-0 w-6 md:w-[calc(max(24px,(100vw-1280px)/2))]" />
      </div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="text-center mt-8 px-6"
      >
        <a href="https://wa.me/2348100201257" target="_blank" rel="noopener noreferrer"
          className="btn-solid px-8 py-4 rounded-full font-mono text-sm tracking-widest text-white font-bold uppercase inline-block">
          Start Step 1 — Book a Call →
        </a>
      </motion.div>
    </section>
  );
}
