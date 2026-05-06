import logo from "@/assets/logo.png";

export function Footer() {
  return (
    <footer className="tex-timber tex-grain text-cream/80 relative">
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <img src={logo} alt="MK Fencing & Gardening" className="h-12 w-12 bg-cream rounded-md p-1" />
            <div>
              <p className="font-display text-xl text-cream">MK Fencing</p>
              <p className="text-xs tracking-[0.3em] uppercase text-gold">& Gardening</p>
            </div>
          </div>
          <p className="mt-6 max-w-sm text-cream/60 leading-relaxed">
            Family-run fencing & gardening services across Pagham, Bognor Regis, Chichester and the wider West Sussex area.
          </p>
        </div>
        <div>
          <p className="eyebrow !text-cream/50">Contact</p>
          <ul className="mt-4 space-y-2">
            <li><a className="story-link" href="tel:07846689457">07846 689457</a></li>
            <li><a className="story-link break-all" href="mailto:mkfencinggardening@hotmail.com">mkfencinggardening@hotmail.com</a></li>
            <li>Pagham, West Sussex</li>
          </ul>
        </div>
        <div>
          <p className="eyebrow !text-cream/50">Explore</p>
          <ul className="mt-4 space-y-2">
            <li><a href="#services" className="story-link">Services</a></li>
            <li><a href="#work" className="story-link">Our Work</a></li>
            <li><a href="#reviews" className="story-link">Reviews</a></li>
            <li><a href="#contact" className="story-link">Get a Quote</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-cream/50">
          <p>© 2026 MK Fencing & Gardening. Pagham, West Sussex.</p>
          <p className="tracking-[0.3em] uppercase">Built with Atlas AI ⚡️</p>
        </div>
      </div>
    </footer>
  );
}
