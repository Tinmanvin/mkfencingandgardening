import { useEffect, useRef, useState } from "react";
import before from "@/assets/before.jpg";
import after from "@/assets/after.jpg";

export function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  useEffect(() => {
    // demo nudge on mount
    const t1 = setTimeout(() => setPos(70), 700);
    const t2 = setTimeout(() => setPos(35), 1500);
    const t3 = setTimeout(() => setPos(50), 2300);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  const move = (clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, x)));
  };

  return (
    <div
      ref={ref}
      className="relative w-full aspect-[16/10] overflow-hidden rounded-2xl select-none cursor-ew-resize shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]"
      onMouseDown={(e) => { dragging.current = true; move(e.clientX); }}
      onMouseMove={(e) => dragging.current && move(e.clientX)}
      onMouseUp={() => (dragging.current = false)}
      onMouseLeave={() => (dragging.current = false)}
      onTouchStart={(e) => move(e.touches[0].clientX)}
      onTouchMove={(e) => move(e.touches[0].clientX)}
    >
      <img src={after} alt="After garden transformation in Pagham" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <img src={before} alt="Before garden transformation" className="w-full h-full object-cover" style={{ filter: "saturate(0.6) contrast(0.95)" }} />
      </div>
      <div className="absolute top-4 left-4 px-3 py-1.5 bg-timber/80 text-cream text-xs tracking-[0.2em] uppercase rounded-full">Before</div>
      <div className="absolute top-4 right-4 px-3 py-1.5 bg-moss text-cream text-xs tracking-[0.2em] uppercase rounded-full">After</div>
      <div className="absolute top-0 bottom-0 w-px bg-cream pointer-events-none" style={{ left: `${pos}%` }}>
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 left-0 w-12 h-12 rounded-full bg-cream shadow-2xl flex items-center justify-center text-timber">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6" /></svg>
        </div>
      </div>
    </div>
  );
}
