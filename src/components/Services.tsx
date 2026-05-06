import { Reveal } from "./Reveal";
import imgFencing from "@/assets/service-fencing.png";
import imgGate from "@/assets/service-gate.png";
import imgTree from "@/assets/service-tree.png";
import imgHedge from "@/assets/service-hedge.png";
import imgTransform from "@/assets/service-transform.png";
import imgClearance from "@/assets/service-clearance.png";

const services = [
  { n: "01", title: "Fencing Installation", desc: "Panels, posts, closeboard & featheredge — built to weather every storm.", icon: "M3 21h18M5 21V8l7-4 7 4v13M9 12h6M9 16h6", image: imgFencing, objectPosition: "center 75%" },
  { n: "02", title: "Gate Installation", desc: "Single & double gates, security-first, perfectly hung and balanced.", icon: "M4 4v16M20 4v16M4 12h16M8 8v8M16 8v8", image: imgGate, objectPosition: "center 25%" },
  { n: "03", title: "Tree & Stump Removal", desc: "Safe, clean removal with stumps ground out — no mess left behind.", icon: "M12 22V8M8 12l4-4 4 4M9 5a3 3 0 1 1 6 0M6 8a3 3 0 1 1 6 0M12 8a3 3 0 1 1 6 0", image: imgTree },
  { n: "04", title: "Hedge Trimming", desc: "Precision shaping for healthy, sculpted hedges — all cuttings hauled away.", icon: "M3 18c4-6 14-6 18 0M3 18v3h18v-3M7 14V8M12 14V6M17 14V8", image: imgHedge },
  { n: "05", title: "Garden Transformation", desc: "Full redesigns — turning bland new-builds into gardens you love.", icon: "M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8 5.8 21.3l2.4-7.4L2 9.4h7.6z", image: imgTransform },
  { n: "06", title: "Garden Clearance", desc: "From overgrown to pristine. We clear, haul and leave it spotless.", icon: "M3 6h18M5 6l1 14h12l1-14M10 11v6M14 11v6M9 6V4h6v2", image: imgClearance },
];

export function Services() {
  return (
    <section id="services" className="relative tex-linen tex-grain bg-cream py-28 md:py-40">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">What We Do</p>
          <h2 className="mt-4 font-display text-4xl md:text-6xl text-timber leading-[1.05]">
            Everything your garden<br /><span className="italic text-moss">needs — done right.</span>
          </h2>
          <p className="mt-6 text-text-muted text-lg max-w-xl">
            One trusted craftsman. Six core services. Zero subcontractors. Every job finished to the standard we'd want at our own home.
          </p>
        </Reveal>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08}>
              <div className="group relative bg-card rounded-2xl h-full overflow-hidden border border-border/50 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-20px_rgba(0,0,0,0.15)]">
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-moss origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700 z-20" />
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={s.image}
                    alt={s.title}
                    style={{ objectPosition: s.objectPosition ?? "center" }}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-timber/60 via-timber/10 to-transparent" />
                  <span className="absolute top-4 right-4 font-display text-cream/80 text-xl">{s.n}</span>
                  <div className="absolute bottom-4 left-4 w-12 h-12 rounded-xl bg-cream/90 backdrop-blur flex items-center justify-center text-moss">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d={s.icon} />
                    </svg>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="font-display text-2xl text-timber">{s.title}</h3>
                  <p className="mt-3 text-text-muted leading-relaxed">{s.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
