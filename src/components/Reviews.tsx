import { Counter } from "./Counter";
import { Reveal } from "./Reveal";

const featured = {
  quote: "We had a fairly bland new build garden and Matt completely transformed it. New fencing, fresh planting, the lot. He turned up when he said he would, worked tirelessly through some grim weather, and left every evening with the site immaculate. We could not recommend him more highly.",
  name: "Sarah",
  loc: "Pagham",
};
const reviews = [
  { q: "Matt fitted new fence panels and a gate after the storm. Honest pricing, brilliant work, lovely guy.", name: "James", loc: "Bognor Regis" },
  { q: "Took down two huge conifers and ground the stumps. Spotless when he left. Couldn't ask for more.", name: "Helen", loc: "Chichester" },
  { q: "Reshaped a hedge that had got way out of hand. It looks better than it ever has.", name: "David", loc: "Selsey" },
  { q: "Cleared the entire back garden in a day. Hauled it all away too. Genuine, hard-working bloke.", name: "Lucy", loc: "Pagham" },
  { q: "Replaced the shed roof in a downpour without a complaint. First-class job.", name: "Paul", loc: "Aldwick" },
  { q: "Matt is the only person I'd trust with my garden now. End of.", name: "Karen", loc: "Felpham" },
];

function Stars() {
  return (
    <div className="flex gap-0.5 text-gold">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .587l3.668 7.431L24 9.75l-6 5.853L19.336 24 12 20.013 4.664 24 6 15.603 0 9.75l8.332-1.732z"/></svg>
      ))}
    </div>
  );
}

export function Reviews() {
  return (
    <section id="reviews" className="relative tex-timber tex-grain text-cream py-28 md:py-40">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="text-center max-w-3xl mx-auto">
          <p className="eyebrow">The Reputation</p>
          <h2 className="mt-4 font-display text-4xl md:text-6xl leading-[1.05]">
            <span className="font-display text-7xl md:text-8xl text-gold"><Counter to={19} /></span><br />
            <span className="italic">five-star reviews. Zero exceptions.</span>
          </h2>
          <div className="mt-4 flex justify-center"><Stars /></div>
        </Reveal>

        <Reveal delay={0.15} className="mt-16">
          <div className="bg-cream text-timber rounded-2xl p-10 md:p-14 max-w-4xl mx-auto relative overflow-hidden">
            <div className="absolute -top-6 left-8 font-display text-[10rem] text-moss/15 leading-none">"</div>
            <Stars />
            <p className="font-display italic text-2xl md:text-3xl mt-6 leading-snug">{featured.quote}</p>
            <p className="mt-8 text-sm tracking-[0.2em] uppercase text-text-muted">— {featured.name}, {featured.loc}</p>
          </div>
        </Reveal>

        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((r, i) => (
            <Reveal key={i} delay={i * 0.07}>
              <div className="bg-cream/95 text-timber rounded-xl p-7 h-full border-l-2 border-gold">
                <Stars />
                <p className="italic mt-4 leading-relaxed">"{r.q}"</p>
                <p className="mt-5 text-xs tracking-[0.2em] uppercase text-text-muted">— {r.name}, {r.loc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-16 text-center">
          <p className="italic text-cream/70 mb-6">Join our happy customers.</p>
          <a href="#contact" className="btn-wave">Book Your Free Quote <span className="arrow">→</span></a>
        </Reveal>
      </div>
    </section>
  );
}
