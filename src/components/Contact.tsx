import { useState } from "react";
import { Reveal } from "./Reveal";

const towns = ["Pagham", "Bognor Regis", "Chichester", "Selsey", "Aldwick", "Felpham", "Middleton-on-Sea"];

export function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="relative">
      <div className="bg-cream tex-linen py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal className="text-center max-w-2xl mx-auto mb-16">
            <p className="eyebrow">Service Area</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl text-timber">Proudly serving <span className="italic text-moss">West Sussex</span></h2>
            <p className="mt-4 text-text-muted">Based in Pagham, working across the county. If you're nearby, we'll be there.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {towns.map((t) => (
                <span key={t} className="px-4 py-1.5 rounded-full text-xs tracking-wider uppercase border border-border bg-card text-text-dark cursor-default transition-[transform,background-color,color,border-color] duration-150 ease-out hover:scale-110 hover:bg-moss hover:text-cream hover:border-moss hover:shadow-md">{t}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      <div className="grid md:grid-cols-2">
        <Reveal x={-40} className="bg-moss-deep text-cream p-10 md:p-20 relative overflow-hidden tex-grain">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 80% 20%, oklch(0.78 0.13 85 / 0.3), transparent 50%)" }} />
          <div className="relative">
            <p className="eyebrow !text-gold">Talk to Matt</p>
            <h2 className="mt-4 font-display text-4xl md:text-6xl leading-[1.05]">
              Ready to transform<br /><span className="italic">your garden?</span>
            </h2>
            <p className="mt-6 text-cream/80 text-lg max-w-md">Free, no-pressure quotes. Direct line to Matt, no call centres, no chasing.</p>

            <div className="mt-12 space-y-6">
              <a href="tel:07846689457" className="block group">
                <p className="text-xs uppercase tracking-[0.3em] text-cream/60">Call directly</p>
                <p className="font-display text-3xl mt-1 story-link">07846 689457</p>
              </a>
              <a href="mailto:mkfencinggardening@hotmail.com" className="block">
                <p className="text-xs uppercase tracking-[0.3em] text-cream/60">Email</p>
                <p className="text-lg mt-1 story-link break-all">mkfencinggardening@hotmail.com</p>
              </a>
              <a href="https://wa.me/447846689457" className="btn-wave mt-4 !bg-gold !text-timber !border-gold hover:!bg-cream hover:!border-cream">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12.05 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.999-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.892 6.994c-.003 5.45-4.437 9.884-9.885 9.884zm8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0 0 20.463 3.488"/></svg>
                WhatsApp Matt
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal x={40} className="bg-card p-10 md:p-20">
          {sent ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 rounded-full bg-moss text-cream flex items-center justify-center mb-6">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 13l4 4L19 7"/></svg>
              </div>
              <h3 className="font-display text-3xl text-timber">Request received.</h3>
              <p className="mt-3 text-text-muted">Matt will be in touch within one working day.</p>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="max-w-md">
              <p className="eyebrow">Request a quote</p>
              <h3 className="mt-3 font-display text-3xl text-timber mb-8">Tell us about the job.</h3>
              <div className="space-y-2">
                <input required placeholder="Full name" className="field" />
                <input required type="tel" placeholder="Phone" className="field" />
                <input required type="email" placeholder="Email" className="field" />
                <select required className="field" defaultValue="">
                  <option value="" disabled>Service needed</option>
                  <option>Fencing</option>
                  <option>Gates</option>
                  <option>Trees & Stumps</option>
                  <option>Hedges</option>
                  <option>Garden Clearance</option>
                  <option>Garden Transformation</option>
                  <option>Other</option>
                </select>
                <textarea required rows={4} placeholder="Brief description" className="field resize-none" />
              </div>
              <button type="submit" className="btn-wave mt-8 w-full">
                Send My Request <span className="arrow">→</span>
              </button>
              <p className="mt-4 text-xs text-text-muted">We'll only use your details to reply to your enquiry.</p>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
