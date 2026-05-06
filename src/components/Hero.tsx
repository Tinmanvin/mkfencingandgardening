import { motion } from "framer-motion";
import hero from "@/assets/hero.jpg";

export function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-end overflow-hidden tex-grain">
      <motion.div
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0"
      >
        <img src={hero} alt="Beautiful transformed garden in West Sussex at golden hour" className="w-full h-full object-cover" fetchPriority="high" />
        <div className="absolute inset-0 hero-overlay" />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pb-24 md:pb-32 pt-40 w-full">
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8 }} className="eyebrow">
          Pagham's Trusted Fencing & Gardening Experts
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 text-cream font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.02] max-w-5xl"
        >
          Transform Your Garden.<br />
          <span className="italic font-normal text-gold/95">Love Your Home Again.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mt-8 max-w-xl text-cream/80 text-lg leading-relaxed"
        >
          Professional fencing, beautiful gardens — done right, first time. Family-run craftsmanship serving West Sussex since day one.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-10 flex flex-wrap items-center gap-5"
        >
          <a href="#contact" className="btn-wave">
            Get Your Free Quote <span className="arrow">→</span>
          </a>
          <a href="tel:07846689457" className="text-cream story-link inline-flex items-center gap-2 text-sm tracking-wider">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            Call Matt: 07846 689457
          </a>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 1 }}
          className="mt-12 flex items-center gap-3 text-cream/70 text-sm"
        >
          <div className="flex text-gold">
            {Array.from({ length: 5 }).map((_, i) => (
              <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .587l3.668 7.431L24 9.75l-6 5.853L19.336 24 12 20.013 4.664 24 6 15.603 0 9.75l8.332-1.732z"/></svg>
            ))}
          </div>
          <span>19 Five-Star Reviews on Facebook</span>
        </motion.div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-cream/60 text-xs tracking-[0.3em] uppercase flex flex-col items-center gap-2 animate-bounce">
        Scroll
        <div className="w-px h-10 bg-cream/40" />
      </div>
    </section>
  );
}
