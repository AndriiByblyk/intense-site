"use client";

import { useEffect } from "react";

// Keeps the full-screen windows (Overlays.tsx, [data-fit]) free of scrolling:
// when a window is opened or the screen changes size, its type scale --fit is
// stepped down from 1 until the content fits the screen (floor 0.6).
const MIN = 0.6;
const STEP = 0.03;

// Measured on the window's body (the watermark may hang over the edge on purpose).
function fit(win: HTMLElement) {
  const body = win.querySelector<HTMLElement>(".fwin__body") ?? win;
  win.style.setProperty("--fit", "1");
  let k = 1;
  while (body.scrollHeight > body.clientHeight + 1 && k > MIN) {
    k = Math.max(MIN, +(k - STEP).toFixed(2));
    win.style.setProperty("--fit", String(k));
  }
}

function fitActive() {
  document.querySelectorAll<HTMLElement>(".modal-bg.active [data-fit]").forEach(fit);
}

export function WindowFit() {
  useEffect(() => {
    let raf = 0;
    const schedule = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(fitActive);
    };
    const mo = new MutationObserver((list) => {
      if (list.some((m) => (m.target as HTMLElement).classList?.contains("modal-bg"))) schedule();
    });
    document.querySelectorAll(".modal-bg").forEach((el) => mo.observe(el, { attributes: true, attributeFilter: ["class"] }));
    // the form grows when it shows errors or the thank-you state
    const ro = new ResizeObserver(schedule);
    document.querySelectorAll("[data-fit] .fwin-bk__panel").forEach((el) => ro.observe(el));
    window.addEventListener("resize", schedule);
    // lazy story photos change nothing in height (their box is fixed by CSS)
    return () => {
      mo.disconnect();
      ro.disconnect();
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}
