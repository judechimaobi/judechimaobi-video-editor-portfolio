"use client";

const items = [
  "Premiere Pro",
  "CapCut",
  "DaVinci Resolve",
  "After Effects",
  "Final Cut Pro",
  "Motion Graphics",
  "Color Grading",
  "Sound Design",
  "Cinematic Edit",
  "Brand Films",
  "Social Content",
  "YouTube Optimization",
];

export default function Marquee() {
  const doubled = [...items, ...items];

  return (
    <div className="relative overflow-hidden py-5 border-y border-[rgba(0,191,255,0.1)]"
      style={{ background: "rgba(0,20,50,0.6)", backdropFilter: "blur(10px)" }}
    >
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
        style={{ background: "linear-gradient(90deg, #020B18, transparent)" }} />
      <div className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
        style={{ background: "linear-gradient(-90deg, #020B18, transparent)" }} />

      <div className="marquee-track">
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center gap-6 mx-6 shrink-0">
            <span className="font-mono text-xs tracking-widest text-white/50 uppercase whitespace-nowrap">
              {item}
            </span>
            <span className="text-[#00BFFF] text-xs">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
