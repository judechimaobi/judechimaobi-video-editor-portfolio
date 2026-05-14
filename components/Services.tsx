"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const services = [
  {
    num: "01",
    icon: "📽",
    title: "YouTube & Long-Form Editing",
    desc: "Full-service YouTube editing: cuts, captions, chapters, thumbnails consulting, pacing optimized for watch time and algorithm performance.",
    tags: ["Premiere Pro", "CapCut", "Captions", "Retention Hooks"],
    cta: "Get a Quote",
  },
  {
    num: "02",
    icon: "🎯",
    title: "Social Media Content",
    desc: "Scroll-stopping Reels, TikToks, and Shorts. Fast-paced, trend-aware editing that drives shares and grows your following.",
    tags: ["Reels", "TikTok", "Shorts", "Trending Audio"],
    cta: "Get a Quote",
  },
  {
    num: "03",
    icon: "🎬",
    title: "Brand & Commercial Films",
    desc: "Cinematic brand videos that communicate your value and stick in your audience's memory. From concept to final delivery.",
    tags: ["Brand Story", "Color Grade", "VFX", "Sound Design"],
    cta: "Get a Quote",
  },
  {
    num: "04",
    icon: "🏢",
    title: "Corporate & Documentary",
    desc: "Professional corporate films, training videos, testimonials, and documentary-style storytelling for serious businesses.",
    tags: ["Interviews", "Documentary", "B-Roll", "Motion GFX"],
    cta: "Get a Quote",
  },
  {
    num: "05",
    icon: "🎵",
    title: "Music Videos",
    desc: "Beat-synced, visually dynamic music videos that amplify the artist's vision and make every second cinematic.",
    tags: ["Beat Sync", "Color Pop", "VFX", "Narrative"],
    cta: "Get a Quote",
  },
  {
    num: "06",
    icon: "✂",
    title: "Raw Footage Rescue",
    desc: "Got hours of shaky, uncut footage? I'll transform it into a polished final product — no matter the condition.",
    tags: ["Stabilization", "Cleanup", "Color Fix", "Audio Fix"],
    cta: "Send Your Footage",
  },
];

export default function Services() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="services" ref={ref} className="relative py-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-4"
        >
          <div className="w-8 h-px bg-[#00BFFF]" />
          <span className="font-mono text-xs tracking-widest text-[#00BFFF] uppercase">Services</span>
        </motion.div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-5xl md:text-7xl leading-tight text-white"
          >
            WHAT I
            <br />
            <span style={{
              background: "linear-gradient(135deg, #00BFFF, #0080FF)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>DELIVER.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="max-w-sm text-white/50 text-base leading-relaxed"
          >
            Production-grade video editing across every format and platform. Built for results, not just aesthetics.
          </motion.p>
        </div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((svc, i) => (
            <motion.div
              key={svc.num}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.08 }}
              className="glass rounded-2xl p-7 gloss relative overflow-hidden group hover:border-[rgba(0,191,255,0.3)] transition-all duration-400 flex flex-col"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: "radial-gradient(ellipse at top left, rgba(0,191,255,0.07), transparent 70%)" }} />

              <div className="flex items-start justify-between mb-5">
                <span className="text-3xl">{svc.icon}</span>
                <span className="font-mono text-xs tracking-widest text-white/20">{svc.num}</span>
              </div>

              <h3 className="font-display text-2xl text-white tracking-wide mb-3">{svc.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed mb-5 flex-1">{svc.desc}</p>

              <div className="flex flex-wrap gap-2 mb-6">
                {svc.tags.map((tag) => (
                  <span key={tag} className="font-mono text-[10px] tracking-widest px-2 py-1 rounded-full border border-[rgba(0,191,255,0.2)] text-[#00BFFF]/70">
                    {tag}
                  </span>
                ))}
              </div>

              <a href="https://wa.me/2348100201257" target="_blank" rel="noopener noreferrer"
                className="btn-glow px-4 py-2.5 rounded-full font-mono text-xs tracking-widest text-[#00BFFF] uppercase font-bold text-center">
                {svc.cta} →
              </a>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-16 text-center"
        >
          <p className="text-white/50 mb-6 text-lg">Not sure which service fits? Let's figure it out together.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="mailto:judechimaobi10@gmail.com"
              className="btn-glow px-8 py-4 rounded-full font-mono text-sm tracking-widest text-[#00BFFF] uppercase font-bold">
              Email Me
            </a>
            <a href="https://wa.me/2348100201257" target="_blank" rel="noopener noreferrer"
              className="btn-solid px-8 py-4 rounded-full font-mono text-sm tracking-widest text-white uppercase font-bold">
              WhatsApp Now
            </a>
            <a href="tel:+2348100201257"
              className="btn-glow px-8 py-4 rounded-full font-mono text-sm tracking-widest text-[#00BFFF] uppercase font-bold">
              Call Me
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
