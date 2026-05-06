import { Counter } from "./Counter";
import { Reveal } from "./Reveal";

const items = [
  { value: 19, suffix: "", label: "Five-Star Reviews" },
  { value: 100, suffix: "%", label: "Recommend Rate" },
  { value: 5, suffix: "+", label: "Years Experience" },
  { value: 1, suffix: "", label: "Family-Run, Pagham" },
];

export function TrustBar() {
  return (
    <section className="relative bg-cream tex-linen border-y border-border/40">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-y-8 md:divide-x md:divide-gold/30">
        {items.map((it, i) => (
          <Reveal key={it.label} delay={i * 0.1} className="text-center md:px-6">
            <div className="font-display text-5xl md:text-6xl text-timber">
              {typeof it.value === "number" && it.value > 1 ? <Counter to={it.value} suffix={it.suffix} /> : <span>{it.value}{it.suffix}</span>}
            </div>
            <div className="mt-2 text-xs tracking-[0.25em] uppercase text-text-muted">{it.label}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
