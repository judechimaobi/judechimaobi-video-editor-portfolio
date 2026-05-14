// "use client";
// import { useState, useRef, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// // Replace these YouTube IDs with your actual video IDs
// const videos = [
//   {
//     id: "dQw4w9WgXcQ",
//     title: "Brand Commercial",
//     category: "Commercial",
//     client: "Client Brand",
//     desc: "High-impact brand film crafted for maximum audience retention and emotional resonance.",
//     tags: ["Premiere Pro", "Color Grade", "Motion GFX"],
//   },
//   {
//     id: "9bZkp7q19f0",
//     title: "YouTube Long-Form",
//     category: "YouTube",
//     client: "Content Creator",
//     desc: "Engaging long-form YouTube content edited to keep viewers watching until the last second.",
//     tags: ["CapCut", "Captions", "Pacing"],
//   },
//   {
//     id: "JGwWNGJdvx8",
//     title: "Social Media Reel",
//     category: "Social",
//     client: "E-commerce Brand",
//     desc: "Fast-paced, scroll-stopping reel optimized for Instagram and TikTok virality.",
//     tags: ["Reels", "Trending Audio", "VFX"],
//   },
//   {
//     id: "kXYiU_JCYtU",
//     title: "Corporate Film",
//     category: "Corporate",
//     client: "Tech Company",
//     desc: "Professional corporate documentary that tells the brand story with cinematic depth.",
//     tags: ["Documentary", "Interview", "Grade"],
//   },
//   {
//     id: "RgKAFK5djSk",
//     title: "Music Video",
//     category: "Music",
//     client: "Recording Artist",
//     desc: "Visual storytelling synced perfectly to rhythm — every cut on the beat.",
//     tags: ["Music Sync", "Color Pop", "VFX"],
//   },
//   {
//     id: "CevxZvSJLk8",
//     title: "Event Highlight",
//     category: "Event",
//     client: "Event Organizer",
//     desc: "Cinematic event recap that captures the energy and leaves audiences wanting more.",
//     tags: ["Highlight", "Drone", "Slo-Mo"],
//   },
// ];

// function VideoCard({
//   video,
//   isActive,
//   onClick,
// }: {
//   video: (typeof videos)[0];
//   isActive: boolean;
//   onClick: () => void;
// }) {
//   const thumb = `https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`;

//   return (
//     <div
//       onClick={onClick}
//       className="relative cursor-pointer rounded-2xl overflow-hidden flex-shrink-0 group"
//       style={{
//         width: isActive ? 580 : 360,
//         height: "min(calc(100vh - 160px), 520px)",
//         transition: "width 0.5s cubic-bezier(0.16,1,0.3,1)",
//       }}
//     >
//       <div
//         className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
//         style={{ backgroundImage: `url(${thumb})` }}
//       />
//       <div className="absolute inset-0 bg-gradient-to-t from-[#020B18] via-[rgba(2,11,24,0.35)] to-transparent" />
//       <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />

//       {isActive && (
//         <div
//           className="absolute inset-0 rounded-2xl pointer-events-none"
//           style={{ boxShadow: "inset 0 0 0 1.5px rgba(0,191,255,0.5), 0 0 40px rgba(0,191,255,0.2)" }}
//         />
//       )}

//       <div className="absolute top-4 left-4">
//         <span className="glass px-3 py-1 rounded-full font-mono text-[10px] tracking-widest text-[#00BFFF] uppercase">
//           {video.category}
//         </span>
//       </div>

//       <div className="absolute inset-0 flex items-center justify-center">
//         <div className={`transition-all duration-300 ${isActive ? "scale-100 opacity-100" : "scale-75 opacity-0 group-hover:scale-100 group-hover:opacity-100"}`}>
//           <div className="w-16 h-16 rounded-full glass-strong flex items-center justify-center"
//             style={{ boxShadow: "0 0 30px rgba(0,191,255,0.4)" }}>
//             <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
//               <path d="M8 5v14l11-7z" />
//             </svg>
//           </div>
//         </div>
//       </div>

//       <div className="absolute bottom-0 left-0 right-0 p-5">
//         <h3 className="font-display text-2xl text-white tracking-wide mb-1">{video.title}</h3>
//         {isActive && (
//           <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
//             <p className="text-white/50 text-sm mb-3">{video.desc}</p>
//             <div className="flex flex-wrap gap-2">
//               {video.tags.map((tag) => (
//                 <span key={tag} className="font-mono text-[10px] tracking-widest px-2 py-1 rounded-full border border-[rgba(0,191,255,0.25)] text-[#00BFFF]">
//                   {tag}
//                 </span>
//               ))}
//             </div>
//           </motion.div>
//         )}
//       </div>
//     </div>
//   );
// }

// function YouTubeModal({ videoId, onClose }: { videoId: string; onClose: () => void }) {
//   return (
//     <motion.div
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       exit={{ opacity: 0 }}
//       className="fixed inset-0 z-[100] flex items-center justify-center px-4"
//       style={{ background: "rgba(2,11,24,0.95)", backdropFilter: "blur(20px)" }}
//       onClick={onClose}
//     >
//       <motion.div
//         initial={{ scale: 0.9, opacity: 0 }}
//         animate={{ scale: 1, opacity: 1 }}
//         transition={{ type: "spring", damping: 20 }}
//         className="relative w-full max-w-4xl"
//         onClick={(e) => e.stopPropagation()}
//       >
//         <button
//           onClick={onClose}
//           className="absolute -top-12 right-0 font-mono text-xs tracking-widest text-white/50 hover:text-white transition-colors uppercase"
//         >
//           ✕ Close
//         </button>
//         <div
//           className="relative rounded-2xl overflow-hidden"
//           style={{ aspectRatio: "16/9", boxShadow: "0 0 80px rgba(0,191,255,0.3), 0 0 0 1px rgba(0,191,255,0.2)" }}
//         >
//           <iframe
//             src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
//             allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//             allowFullScreen
//             className="absolute inset-0 w-full h-full"
//           />
//         </div>
//       </motion.div>
//     </motion.div>
//   );
// }

// export default function Work() {
//   const [activeIndex, setActiveIndex] = useState(0);
//   const [playingId, setPlayingId] = useState<string | null>(null);

//   const outerRef = useRef<HTMLDivElement>(null);
//   const trackRef = useRef<HTMLDivElement>(null);
//   const barRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     const outer = outerRef.current;
//     const track = trackRef.current;
//     if (!outer || !track) return;

//     function init() {
//       if (!outer || !track) return;
//       const vw = window.innerWidth;
//       const vh = window.innerHeight;

//       const head = track.querySelector<HTMLElement>(".hs-head");
//       if (head) { head.style.width = vw + "px"; head.style.height = vh + "px"; }

//       track.querySelectorAll<HTMLElement>(".hs-panel").forEach((p) => {
//         p.style.height = vh + "px";
//       });

//       const dist = Math.max(0, track.scrollWidth - vw);
//       outer.dataset.dist = String(dist);
//       outer.style.height = dist + vh + "px";
//       outer.style.visibility = "visible";
//     }

//     function onScroll() {
//       if (!outer || !track) return;
//       const dist = Number(outer.dataset.dist) || 0;
//       if (dist <= 0) return;
//       const scrolledIn = -outer.getBoundingClientRect().top;
//       if (scrolledIn < 0 || scrolledIn > dist) return;

//       track.style.transform = `translateX(${-scrolledIn}px)`;
//       if (barRef.current) barRef.current.style.width = (scrolledIn / dist) * 100 + "%";
//     }

//     window.addEventListener("load", init);
//     window.addEventListener("resize", init);
//     window.addEventListener("scroll", onScroll, { passive: true });
//     init();

//     return () => {
//       window.removeEventListener("load", init);
//       window.removeEventListener("resize", init);
//       window.removeEventListener("scroll", onScroll);
//     };
//   }, []);

//   const handleCardClick = (index: number, videoId: string) => {
//     if (activeIndex === index) setPlayingId(videoId);
//     else setActiveIndex(index);
//   };

//   return (
//     <>
//       <div id="work" ref={outerRef} style={{ position: "relative", visibility: "hidden" }}>
//         <div style={{ position: "sticky", top: 0, height: "100vh", width: "100%", overflow: "hidden" }}>
//           <div
//             ref={trackRef}
//             style={{
//               position: "absolute", top: 0, left: 0, height: "100vh",
//               display: "flex", alignItems: "center", gap: 20,
//               willChange: "transform",
//             }}
//           >
//             {/* ── HEAD PANEL ── */}
//             <div
//               className="hs-head flex-shrink-0 relative flex flex-col justify-center"
//               style={{
//                 padding: "0 3rem",
//                 background: "radial-gradient(ellipse 80% 100% at 0% 50%, rgba(0,80,180,0.12) 0%, transparent 70%), #020B18",
//                 borderRight: "1px solid rgba(0,191,255,0.08)",
//               }}
//             >
//               {/* Progress bar */}
//               <div ref={barRef} style={{
//                 position: "absolute", bottom: 0, left: 0,
//                 height: 3, width: "0%",
//                 background: "linear-gradient(90deg, #00BFFF, #0060CC)",
//                 transition: "width 0.05s linear",
//               }} />

//               <div className="flex items-center gap-3 mb-4">
//                 <div className="w-8 h-px bg-[#00BFFF]" />
//                 <span className="font-mono text-xs tracking-widest text-[#00BFFF] uppercase">Portfolio</span>
//               </div>

//               <h2 className="font-display leading-tight text-white mb-4"
//                 style={{ fontSize: "clamp(2.8rem,5vw,5rem)" }}>
//                 SELECTED<br />
//                 <span style={{
//                   background: "linear-gradient(135deg, #00BFFF, #0080FF)",
//                   WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
//                 }}>WORK.</span>
//               </h2>

//               <p className="font-mono text-xs tracking-widest text-white/30 uppercase mb-1">Scroll to explore</p>
//               <p className="font-mono text-xs tracking-widest text-white/20 uppercase">Click once to expand · again to play</p>

//               <div className="absolute bottom-12 right-10 flex items-center gap-2 font-mono text-[10px] tracking-widest text-white/30 uppercase">
//                 <span>Scroll</span>
//                 <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#00BFFF" strokeWidth="2">
//                   <path d="M5 12h14M12 5l7 7-7 7" />
//                 </svg>
//               </div>
//             </div>

//             {/* ── VIDEO CARDS ── */}
//             {videos.map((video, i) => (
//               <div key={video.id} className="hs-panel flex-shrink-0 flex items-center px-2">
//                 <VideoCard
//                   video={video}
//                   isActive={activeIndex === i}
//                   onClick={() => handleCardClick(i, video.id)}
//                 />
//               </div>
//             ))}

//             {/* ── TRAILING CTA ── */}
//             <div className="hs-panel flex-shrink-0 flex items-center justify-center px-16" style={{ minWidth: 360 }}>
//               <div className="text-center">
//                 <p className="font-display text-3xl text-white mb-2 tracking-wide">Like what you see?</p>
//                 <p className="text-white/40 text-sm mb-8">Let's build something together.</p>
//                 <a href="#contact" className="btn-solid px-8 py-4 rounded-full font-mono text-sm tracking-widest text-white font-bold uppercase inline-block">
//                   Discuss Your Project →
//                 </a>
//               </div>
//             </div>

//           </div>
//         </div>
//       </div>

//       <AnimatePresence>
//         {playingId && <YouTubeModal videoId={playingId} onClose={() => setPlayingId(null)} />}
//       </AnimatePresence>
//     </>
//   );
// }







"use client";
import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
// https://youtu.be/BabLvi57gbA
// Replace these YouTube IDs with your actual video IDs
const videos = [
  // {
  //   id: "BabLvi57gbA",
  //   title: "Brand Commercial",
  //   category: "Commercial",
  //   client: "Client Brand",
  //   desc: "High-impact brand film crafted for maximum audience retention and emotional resonance.",
  //   tags: ["Premiere Pro", "Color Grade", "Motion GFX"],
  // },
  {
    id: "TQOqoPqNWSE",
    title: "Event THRILLER video",
    category: "Event",
    client: "Event Organizer",
    desc: "Cinematic event recap that captures the energy and leaves audiences wanting more.",
    tags: ["Music Sync", "Cinematography", "VFX"],
  },
  {
    id: "MGuOPPHjwMU",
    title: "Social Media AD",
    category: "Social",
    client: "E-commerce Brand",
    desc: "Fast-paced, scroll-stopping reel optimized for Instagram and TikTok virality.",
    tags: ["Reels", "Trending Audio", "VFX"],
  },
  {
    id: "pvvz3FmvpSk",
    title: "Custom Logo Reveal for Tech Hive",
    category: "Branding",
    client: "Tech Startup",
    desc: "Sleek and modern logo animation that establishes a strong brand identity in seconds.",
    tags: ["After Effects", "Animation", "3D", "Premiere Pro"],
  },
  {
    id: "AfRXn6H6Sac",
    title: "App Video AD",
    category: "Marketing",
    client: "Start up",
    desc: "Attention-grabbing app promo video designed to drive installs and user engagement.",
    tags: ["CapCut", "Captions", "Animation"],
  },
  {
    id: "dSNHvo4SxRE",
    title: "Restock Custom Logo Reveal",
    category: "Branding",
    client: "Tech Startup",
    desc: "Sleek and modern logo animation that establishes a strong brand identity in seconds.",
    tags: ["After Effects", "Animation", "3D", "Premiere Pro"],
  },
  {
    id: "nr2rCf5k04Q",
    title: "Tech Hive Custom Video Transition",
    category: "Branding",
    client: "Tech Community",
    desc: "Dynamic custom video transition designed to enhance brand recognition and elevate content quality.",
    tags: ["After Effects", "Animation", "Premiere Pro"],
  },
  {
    id: "pkLpX68yfxA",
    title: "YouTube Long-Form",
    category: "YouTube",
    client: "Content Creator",
    desc: "Engaging long-form YouTube content edited to keep viewers watching until the last second.",
    tags: ["CapCut", "Captions", "Tutorial"],
  },
  {
    id: "KBZVcx7IlUU",
    title: "Youtube Infographic Video",
    category: "Youtube",
    client: "Youtube Creator",
    desc: "Engaging infographic video that simplifies complex topics for easy understanding.",
    tags: ["Documentary", "Animation", "Infographics"],
  },
  {
    id: "BabLvi57gbA",
    title: "Youtube Explainer Video",
    category: "Youtube",
    client: "Creator",
    desc: "High-impact brand film crafted for maximum audience retention and emotional resonance.",
    tags: ["Premiere Pro", "Color Grade", "Motion GFX"],
  },
  // {
  //   id: "CevxZvSJLk8",
  //   title: "Event Highlight",
  //   category: "Event",
  //   client: "Event Organizer",
  //   desc: "Cinematic event recap that captures the energy and leaves audiences wanting more.",
  //   tags: ["Highlight", "Drone", "Slo-Mo"],
  // },
];

function VideoCard({
  video,
  isActive,
  onClick,
}: {
  video: (typeof videos)[0];
  isActive: boolean;
  onClick: () => void;
}) {
  const thumb = `https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`;

  return (
    <div
      onClick={onClick}
      className={`h-scroll-item relative cursor-pointer transition-all duration-500 rounded-2xl overflow-hidden
        ${isActive ? "w-[520px] md:w-[640px]" : "w-[320px] md:w-[380px]"}
        flex-shrink-0 group`}
      style={{ minHeight: "340px" }}
    >
      {/* Thumbnail */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
        style={{ backgroundImage: `url(${thumb})` }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#020B18] via-[rgba(2,11,24,0.4)] to-transparent" />

      {/* Gloss */}
      <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />

      {/* Border glow on active */}
      {isActive && (
        <div className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{ boxShadow: "inset 0 0 0 1.5px rgba(0,191,255,0.5), 0 0 40px rgba(0,191,255,0.2)" }} />
      )}

      {/* Category badge */}
      <div className="absolute top-4 left-4">
        <span className="glass px-3 py-1 rounded-full font-mono text-[10px] tracking-widest text-[#00BFFF] uppercase">
          {video.category}
        </span>
      </div>

      {/* Play button */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className={`transition-all duration-300 ${isActive ? "scale-100 opacity-100" : "scale-75 opacity-0 group-hover:scale-100 group-hover:opacity-100"}`}>
          <div className="w-16 h-16 rounded-full glass-strong flex items-center justify-center"
            style={{ boxShadow: "0 0 30px rgba(0,191,255,0.4)" }}>
            <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <h3 className="font-display text-2xl text-white tracking-wide mb-1">{video.title}</h3>
        {isActive && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
            <p className="text-white/50 text-sm mb-3">{video.desc}</p>
            <div className="flex flex-wrap gap-2">
              {video.tags.map((tag) => (
                <span key={tag} className="font-mono text-[10px] tracking-widest px-2 py-1 rounded-full border border-[rgba(0,191,255,0.25)] text-[#00BFFF]">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function YouTubeModal({ videoId, onClose }: { videoId: string; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center px-4"
      style={{ background: "rgba(2,11,24,0.95)", backdropFilter: "blur(20px)" }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", damping: 20 }}
        className="relative w-full max-w-4xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 font-mono text-xs tracking-widest text-white/50 hover:text-white transition-colors uppercase flex items-center gap-2"
        >
          <span>✕ Close</span>
        </button>
        <div
          className="relative rounded-2xl overflow-hidden"
          style={{
            aspectRatio: "16/9",
            boxShadow: "0 0 80px rgba(0,191,255,0.3), 0 0 0 1px rgba(0,191,255,0.2)",
          }}
        >
          <iframe
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Work() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const handleCardClick = (index: number, videoId: string) => {
    if (activeIndex === index) {
      setPlayingId(videoId);
    } else {
      setActiveIndex(index);
    }
  };

  const scrollTo = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir === "left" ? -400 : 400, behavior: "smooth" });
  };

  return (
    <section id="work" ref={ref} className="relative py-32 overflow-hidden">
      {/* Bg */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(0,80,180,0.08) 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto px-6 mb-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-4"
        >
          <div className="w-8 h-px bg-[#00BFFF]" />
          <span className="font-mono text-xs tracking-widest text-[#00BFFF] uppercase">Portfolio</span>
        </motion.div>

        <div className="flex items-end justify-between gap-6">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-5xl md:text-7xl leading-tight text-white"
          >
            SELECTED
            <br />
            <span style={{
              background: "linear-gradient(135deg, #00BFFF, #0080FF)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>WORK.</span>
          </motion.h2>

          {/* Nav arrows */}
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
          ← Scroll to explore · Click once to expand · Click again to play
        </motion.p>
      </div>

      {/* Horizontal scroll */}
      <div
        ref={scrollRef}
        className="h-scroll-container flex gap-5 px-6 pb-6"
        style={{ maxWidth: "100vw" }}
      >
        {/* Left spacer */}
        <div className="shrink-0 w-[calc(max(0px,(100vw-1280px)/2))]" />

        {videos.map((video, i) => (
          <VideoCard
            key={video.id}
            video={video}
            isActive={activeIndex === i}
            onClick={() => handleCardClick(i, video.id)}
          />
        ))}

        {/* Right spacer */}
        <div className="shrink-0 w-[calc(max(0px,(100vw-1280px)/2))]" />
      </div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="text-center mt-12 px-6"
      >
        {/* <p className="text-white/40 text-sm mb-4">These are placeholder videos — your real work goes here.</p> */}
        <a href="#contact"
          className="btn-solid px-8 py-4 rounded-full font-mono text-sm tracking-widest text-white font-bold uppercase inline-block">
          Discuss Your Project →
        </a>
      </motion.div>

      {/* YouTube modal */}
      {playingId && (
        <YouTubeModal videoId={playingId} onClose={() => setPlayingId(null)} />
      )}
    </section>
  );
}
