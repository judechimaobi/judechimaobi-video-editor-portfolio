"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const testimonials = [
  {
    quote: "Jude transformed 4 hours of raw conference footage into a 3-minute highlight reel that went viral on LinkedIn. We've never had engagement like that before.",
    name: "Amara Johnson",
    role: "Marketing Director",
    company: "TechStart Africa",
    avatar: "AJ",
  },
  {
    quote: "Our YouTube channel went from 2k to 50k subscribers in 6 months after Jude started editing for us. His pacing and storytelling instinct is on another level.",
    name: "David O.",
    role: "YouTuber & Content Creator",
    company: "550K+ Subscribers",
    avatar: "DO",
  },
  {
    quote: "He delivered a full brand film in 48 hours that our entire team loved. No revisions needed. I've never worked with an editor that efficient.",
    name: "Sophia R.",
    role: "Founder & CEO",
    company: "Bloom Media UK",
    avatar: "SR",
  },
  {
    quote: "The social media content Jude produces consistently outperforms everything else we post. His understanding of what stops the scroll is unmatched.",
    name: "Emmanuel K.",
    role: "Head of Social",
    company: "Lagos Fashion Week",
    avatar: "EK",
  },
];

export default function Testimonials() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="testimonials" ref={ref} className="relative py-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-4"
        >
          <div className="w-8 h-px bg-[#00BFFF]" />
          <span className="font-mono text-xs tracking-widest text-[#00BFFF] uppercase">Social Proof</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display text-5xl md:text-7xl leading-tight text-white mb-16"
        >
          WHAT CLIENTS
          <br />
          <span style={{
            background: "linear-gradient(135deg, #00BFFF, #0080FF)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}>SAY.</span>
        </motion.h2>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.1 }}
              className="glass rounded-2xl p-8 gloss relative overflow-hidden group hover:border-[rgba(0,191,255,0.25)] transition-all duration-300"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                style={{ background: "radial-gradient(ellipse at top right, rgba(0,191,255,0.06), transparent 60%)" }} />

              {/* Quote mark */}
              <div className="font-display text-8xl leading-none text-[#00BFFF] opacity-15 absolute top-4 right-6 select-none">
                "
              </div>

              <p className="text-white/70 text-base md:text-lg leading-relaxed mb-8 relative z-10">
                "{t.quote}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center font-display text-lg text-white"
                  style={{
                    background: "linear-gradient(135deg, rgba(0,100,200,0.6), rgba(0,60,140,0.6))",
                    border: "1px solid rgba(0,191,255,0.3)",
                  }}>
                  {t.avatar}
                </div>
                <div>
                  <div className="font-display text-lg text-white tracking-wide">{t.name}</div>
                  <div className="font-mono text-xs tracking-widest text-[#00BFFF] opacity-70">
                    {t.role} — {t.company}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
