import { Reveal } from "./Reveal";
import { BeforeAfter } from "./BeforeAfter";
import { Carousel } from "./Carousel";

export function Gallery() {
  return (
    <section id="work" className="relative tex-timber tex-grain text-cream py-28 md:py-40 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">The Work</p>
          <h2 className="mt-4 font-display text-4xl md:text-6xl leading-[1.05]">
            See the difference.<br /><span className="italic text-gold">Drag to reveal.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.15} className="mt-14">
          <BeforeAfter />
        </Reveal>

        <Reveal delay={0.2} className="mt-20">
          <div className="flex items-end justify-between mb-8">
            <h3 className="font-display text-3xl md:text-4xl">Recent Projects</h3>
            <p className="hidden md:block text-cream/60 text-sm tracking-wider uppercase">Hover to pause</p>
          </div>
          <Carousel />
        </Reveal>

        <Reveal delay={0.1} className="mt-16 text-center">
          <p className="text-cream/70 italic text-lg mb-6">Inspired? Let's do this to your garden.</p>
          <a href="#contact" className="btn-wave">
            Get a Free Quote <span className="arrow">→</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
