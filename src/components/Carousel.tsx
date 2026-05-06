import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";

const slides = [
  { src: g1, label: "Featheredge fence install — Pagham" },
  { src: g2, label: "Custom oak driveway gate — Chichester" },
  { src: g3, label: "Hedge shaping — Bognor Regis" },
  { src: g4, label: "Garden clearance — Selsey" },
];

export function Carousel() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((p) => (p + 1) % slides.length), 4500);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <div
      className="relative w-full aspect-[16/9] overflow-hidden rounded-2xl bg-timber-deep"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <AnimatePresence mode="sync">
        <motion.div
          key={i}
          initial={{ opacity: 0, rotateY: 12, scale: 1.04 }}
          animate={{ opacity: 1, rotateY: 0, scale: 1 }}
          exit={{ opacity: 0, rotateY: -12, scale: 0.98 }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
          style={{ transformPerspective: 1200 }}
        >
          <img src={slides[i].src} alt={slides[i].label} className="w-full h-full object-cover kenburns" />
          <div className="absolute inset-0 bg-gradient-to-t from-timber-deep/80 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 text-cream">
            <div className="eyebrow !text-cream/70">0{i + 1} / 0{slides.length}</div>
            <p className="font-display text-2xl md:text-3xl mt-2 max-w-md">{slides[i].label}</p>
          </div>
        </motion.div>
      </AnimatePresence>

      <button
        aria-label="Previous"
        onClick={() => setI((p) => (p - 1 + slides.length) % slides.length)}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-cream/90 hover:bg-cream text-timber flex items-center justify-center transition"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 18l-6-6 6-6"/></svg>
      </button>
      <button
        aria-label="Next"
        onClick={() => setI((p) => (p + 1) % slides.length)}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-cream/90 hover:bg-cream text-timber flex items-center justify-center transition"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 6l6 6-6 6"/></svg>
      </button>

      <div className="absolute bottom-6 right-6 flex gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setI(idx)}
            aria-label={`Slide ${idx + 1}`}
            className={`h-[2px] transition-all duration-500 ${idx === i ? "w-10 bg-gold" : "w-5 bg-cream/40"}`}
          />
        ))}
      </div>
    </div>
  );
}
