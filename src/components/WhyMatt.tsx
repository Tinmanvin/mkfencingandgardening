import { Reveal } from "./Reveal";
import matt from "@/assets/matt.jpg";

const points = [
  { t: "Reliable", d: "Custom panels, awkward corners, large trees all handled with care." },
  { t: "Considerate", d: "Tidy on site. Respectful of neighbours. Leaves it cleaner than he found it." },
  { t: "Skilled", d: "Custom panels, awkward corners, large trees — handled with care." },
  { t: "Honest", d: "Fair pricing, transparent quotes, no nasty surprises at the end." },
];

export function WhyMatt() {
  return (
    <section className="relative bg-cream tex-linen overflow-hidden">
      <div className="grid md:grid-cols-2">
        <Reveal x={-40} className="relative min-h-[60vh] md:min-h-[80vh] tex-timber">
          <img src={matt} alt="Matt — owner of MK Fencing & Gardening, Pagham" loading="lazy" className="w-full h-full object-cover absolute inset-0 mix-blend-luminosity opacity-90" />
          <div className="absolute inset-0 bg-gradient-to-t from-timber via-timber/20 to-transparent" />
          <div className="absolute bottom-8 left-8 text-cream">
            <p className="eyebrow !text-gold">The Craftsman</p>
            <p className="font-display text-3xl mt-2">Matt — Owner</p>
          </div>
        </Reveal>
        <div className="px-6 md:px-16 py-24 md:py-32 flex items-center">
          <div className="max-w-lg">
            <Reveal>
              <p className="eyebrow">Why MK</p>
              <h2 className="mt-4 font-display text-4xl md:text-5xl text-timber leading-[1.1]">
                Why homeowners across West Sussex<br /><span className="italic text-moss">choose Matt.</span>
              </h2>
            </Reveal>
            <ul className="mt-10 space-y-7">
              {points.map((p, i) => (
                <Reveal key={p.t} delay={i * 0.1}>
                  <li className="flex gap-5">
                    <div className="shrink-0 w-10 h-10 rounded-full bg-moss text-cream flex items-center justify-center font-display leading-none pt-[2px]">
                      <span className="block">{i + 1}</span>
                    </div>
                    <div>
                      <h4 className="font-display text-xl text-timber">{p.t}</h4>
                      <p className="text-text-muted mt-1 leading-relaxed">{p.d}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
