"use client";

import { useEffect, useRef, useState } from "react";

// Review body: clamped to a few lines; "Читати повністю" opens it in place.
// The button only appears when the text is actually longer than the clamp.
export function ReviewText({ text }: { text: string }) {
  const [open, setOpen] = useState(false);
  const [long, setLong] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const check = () => setLong(el.scrollHeight > el.clientHeight + 4);
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <>
      <div ref={ref} className={`rv-text${open ? " is-open" : ""}`}>
        {text.split(/\n\s*\n/).map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      {(long || open) && (
        <button type="button" className="rv-more" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          {open ? "Згорнути" : "Читати повністю"}
        </button>
      )}
    </>
  );
}
