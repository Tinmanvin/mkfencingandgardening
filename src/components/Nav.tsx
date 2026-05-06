import { useEffect, useState } from "react";
import logo from "@/assets/logo.png";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#services", label: "Services" },
    { href: "#work", label: "Work" },
    { href: "#reviews", label: "Reviews" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-timber/85 backdrop-blur-md py-3 border-b border-white/5" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3">
          <img src={logo} alt="MK Fencing & Gardening" className="h-11 w-11 object-contain bg-cream rounded-md p-1" />
          <div className="hidden sm:block leading-tight text-cream">
            <div className="font-display text-lg">MK Fencing</div>
            <div className="text-[10px] tracking-[0.3em] uppercase text-gold">& Gardening</div>
          </div>
        </a>
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-cream/80 hover:text-cream story-link text-sm tracking-wide font-[var(--font-accent)]">
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="btn-wave !py-3 !px-5 !text-[0.7rem]">
          Free Quote <span className="arrow">→</span>
        </a>
      </div>
    </header>
  );
}
