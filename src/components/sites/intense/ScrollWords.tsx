"use client";

import { useEffect, useRef } from "react";

// Scroll text reveal — ported from the Framer "Text Reveal Scroll" helper the
// user picked (18 Dec 2026, framer.com/m/text-reveal-scroll-helper-16vc5F):
//  - the text is cut into characters (or words), all dimmed to `dim`;
//  - progress runs from the moment the block's top reaches `start` % of the
//    screen height to the moment its bottom reaches `end` %;
//  - characters before the progress point are fully lit, the one AT the point
//    fades in proportionally, the rest stay dim.
// Differences from the Framer original, on purpose: the split happens on the
// server (the text is in the HTML, readable without JS and by screen readers
// via aria-label), words never break inside, reduced-motion shows it lit.
type Props = {
  text: string;
  className?: string;
  mode?: "chars" | "words";
  /** % of viewport height where the reveal starts (block top) */
  start?: number;
  /** % of viewport height where it ends (block bottom) */
  end?: number;
  /** opacity of not-yet-revealed text */
  dim?: number;
};

export function ScrollWords({ text, className, mode = "chars", start = 90, end = 30, dim = 0.2 }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const segs = Array.from(el.querySelectorAll<HTMLElement>(mode === "chars" ? ".sw__c" : ".sw__word"));
    const n = segs.length;
    if (!n) return;
    el.classList.add("sw--on");
    let visible = false;
    let raf = 0;
    let lastLit = -1;
    let lastFrac = -1;

    const compute = () => {
      raf = 0;
      if (!visible) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const startPx = vh * (start / 100);
      const endPx = vh * (end / 100);
      const p = Math.min(Math.max((startPx - r.top) / (r.height + startPx - endPx), 0), 1);
      const lit = Math.floor(p * n);
      const frac = p * n - lit;
      if (lit === lastLit && Math.abs(frac - lastFrac) < 0.01) return;
      // only touch the characters whose state changed since the last frame
      const lo = Math.max(0, Math.min(lit, lastLit < 0 ? 0 : lastLit) - 1);
      const hi = Math.min(n - 1, Math.max(lit, lastLit < 0 ? n - 1 : lastLit) + 1);
      for (let i = lo; i <= hi; i++) {
        const o = i < lit ? 1 : i === lit ? dim + frac * (1 - dim) : dim;
        segs[i].style.opacity = String(Math.round(o * 1000) / 1000);
      }
      lastLit = lit;
      lastFrac = frac;
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(compute);
    };

    // first paint after hydration: every segment gets its state
    for (const s of segs) s.style.opacity = String(dim);
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
        if (visible) schedule();
      },
      { rootMargin: "200px 0px 200px 0px", threshold: 0 },
    );
    io.observe(el);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(raf);
      el.classList.remove("sw--on");
      for (const s of segs) s.style.opacity = "";
    };
  }, [mode, start, end, dim]);

  const words = text.split(" ");
  return (
    <h2 ref={ref} className={`sw ${className ?? ""}`} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true">
          <span className="sw__word">
            {mode === "chars"
              ? Array.from(w).map((ch, j) => (
                  <span className="sw__c" key={j}>
                    {ch}
                  </span>
                ))
              : w}
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </h2>
  );
}
