"use client";

import { useCallback, useEffect, useImperativeHandle, useRef, useState, type ReactNode, type Ref } from "react";

// Window rule (7 Dec 2026): a window never scrolls. Content taller than its box
// flows into further pages to the side (CSS columns, one page = the box width,
// `--pg-cols` columns per page), turned with swipe, arrows, ← / → or the dots.
// The controls row always keeps its height, so the box never changes size.
export type PagesApi = {
  /** go to the page that holds this element */
  show: (el: Element | null) => void;
};

const GAP = 40;

function Chevron({ back }: { back?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={back ? "M14.5 6 8.5 12l6 6" : "M9.5 6l6 6-6 6"} />
    </svg>
  );
}

export { Chevron };

export function Pages({
  children,
  className = "",
  label,
  api,
  onPage,
}: {
  children: ReactNode;
  className?: string;
  label: string;
  api?: Ref<PagesApi>;
  onPage?: (page: number, flow: HTMLElement) => void;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const flowRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [count, setCount] = useState(1);
  const step = useRef(0);
  const cur = Math.min(page, count - 1);

  const measure = useCallback(() => {
    const box = boxRef.current;
    const flow = flowRef.current;
    if (!box || !flow) return;
    const w = box.clientWidth;
    const cols = Math.max(1, parseInt(getComputedStyle(box).getPropertyValue("--pg-cols")) || 1);
    flow.style.columnWidth = `${(w - (cols - 1) * GAP) / cols}px`;
    flow.style.columnGap = `${GAP}px`;
    step.current = w + GAP;
    setCount(Math.max(1, Math.round((flow.scrollWidth + GAP) / step.current)));
  }, []);

  useEffect(() => {
    const box = boxRef.current;
    const flow = flowRef.current;
    if (!box || !flow) return;
    const ro = new ResizeObserver(measure);
    ro.observe(box);
    // content swaps (another case, the thank-you state) change the page count
    const mo = new MutationObserver(measure);
    mo.observe(flow, { childList: true, subtree: true, characterData: true });
    document.fonts?.ready.then(measure);
    return () => {
      ro.disconnect();
      mo.disconnect();
    };
  }, [measure]);

  useEffect(() => {
    const flow = flowRef.current;
    if (!flow) return;
    flow.style.transform = `translate3d(${-cur * step.current}px,0,0)`;
    onPage?.(cur, flow);
  }, [cur, count, onPage]);

  const go = useCallback((d: number) => setPage((p) => Math.max(0, Math.min(count - 1, Math.min(p, count - 1) + d))), [count]);

  useImperativeHandle(api, () => ({
    show: (el) => {
      const flow = flowRef.current;
      if (!flow || !el || !step.current) return;
      const x = el.getBoundingClientRect().left - flow.getBoundingClientRect().left;
      setPage(Math.max(0, Math.floor((x + 1) / step.current)));
    },
  }));

  // ← / → turn pages while the window is open (not while typing)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const box = boxRef.current;
      if (!box || !box.closest("dialog[open]")) return;
      const t = e.target as HTMLElement;
      if (t.closest("input, select, textarea")) return;
      if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  // swipe (touch / pen): the flow follows the finger, then settles on a page
  const drag = useRef<{ x: number; y: number; on: boolean; id: number } | null>(null);
  const onDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" || count < 2) return;
    drag.current = { x: e.clientX, y: e.clientY, on: false, id: e.pointerId };
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    const flow = flowRef.current;
    if (!d || !flow || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!d.on) {
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy)) return;
      d.on = true;
      flow.classList.add("is-drag");
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    }
    const edge = (cur === 0 && dx > 0) || (cur === count - 1 && dx < 0) ? 0.3 : 1;
    flow.style.transform = `translate3d(${-cur * step.current + dx * edge}px,0,0)`;
  };
  const onUp = (e: React.PointerEvent) => {
    const d = drag.current;
    const flow = flowRef.current;
    drag.current = null;
    if (!d || !flow || !d.on) return;
    flow.classList.remove("is-drag");
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 48) go(dx < 0 ? 1 : -1);
    else flow.style.transform = `translate3d(${-cur * step.current}px,0,0)`;
  };

  return (
    <div className={`pg ${className}`}>
      <div
        ref={boxRef}
        className="pg__box"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <div ref={flowRef} className="pg__flow">
          {children}
        </div>
      </div>
      <div className={`pg__ctrl${count > 1 ? "" : " is-single"}`} aria-hidden={count < 2 || undefined}>
        <button type="button" className="pg__btn" onClick={() => go(-1)} disabled={cur === 0} aria-label={`${label}: попередня сторінка`} tabIndex={count < 2 ? -1 : undefined}>
          <Chevron back />
        </button>
        <span className="pg__dots" aria-hidden="true">
          {Array.from({ length: count }, (_, i) => (
            <i key={i} className={i === cur ? "is-on" : undefined} />
          ))}
        </span>
        <span className="pg__count" aria-live="polite">
          {cur + 1} / {count}
        </span>
        <button type="button" className="pg__btn" onClick={() => go(1)} disabled={cur >= count - 1} aria-label={`${label}: наступна сторінка`} tabIndex={count < 2 ? -1 : undefined}>
          <Chevron />
        </button>
      </div>
    </div>
  );
}
