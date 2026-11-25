"use client";

import { useEffect } from "react";

// Scroll reveal for the whole page (replaces MotionObserver).
//
// Elements are tagged here by role, so the components keep their markup:
//   data-rv="label"  — section label: the ≡ bars draw, the text slides in
//   data-rv="title"  — block title: rises out of a mask
//   data-rv="up"     — text / small blocks: fade + short rise
//   data-rv="media"  — photo frames: the frame opens upward, the photo settles from 1.1×
//   data-rv="row"    — carousels / card rows: the children arrive one after another
// Existing [data-reveal] elements without a role get "up".
//
// Hidden "before" states live in redesign.css under html.rv-ready, which is
// only set here — so without JavaScript or with reduced motion nothing is
// ever hidden. Elements already on screen at load are marked shown before
// html.rv-ready switches on, so nothing blinks. Shown once, never replayed.
const ROLES: [string, string][] = [
  [".section-label, .ifoot__label, .bk__label", "label"],
  [".svc-intro__title, .smile__title, .rvm__title, .bk__title, .ifoot__title", "title"],
  [
    ".svc-intro__lead, .ismile__lead, .rvm__sub, .bk__lead, .ifoot__lead, .ifoot__actions, .svc-nav, .case-filter, .rvm__nav, .bk__panel, .ifoot__col",
    "up",
  ],
  [".ifoot__photo, .svc-sign", "media"],
  [".car__rail, .rvm__list", "row"],
];

export function Reveal() {
  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    for (const [sel, role] of ROLES) {
      document.querySelectorAll<HTMLElement>(sel).forEach((el) => {
        if (!el.dataset.rv && !el.closest("#modal, dialog, .ih, .mmenu")) el.dataset.rv = role;
      });
    }
    document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-rv])").forEach((el) => (el.dataset.rv = "up"));
    // inside a row, every child gets its place in the queue
    document.querySelectorAll<HTMLElement>('[data-rv="row"]').forEach((row) => {
      Array.from(row.children).forEach((c, i) => {
        const el = c as HTMLElement;
        el.style.setProperty("--ri", String(Math.min(i, 6)));
        // the row moves its children; they don't reveal on their own as well
        el.querySelectorAll<HTMLElement>("[data-rv]").forEach((x) => {
          delete x.dataset.rv;
          x.classList.add("is-in");
        });
        if (el.dataset.rv) delete el.dataset.rv;
        el.classList.add("is-in");
      });
    });

    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-rv]"));
    const show = (el: HTMLElement) => {
      if (el.classList.contains("is-rv")) return;
      el.classList.add("is-in", "is-rv");
      if (el.dataset.rv === "row") window.setTimeout(() => el.classList.add("rv-done"), 2200);
    };

    // The hidden states clip the element itself (titles are clipped to zero
    // height), and IntersectionObserver counts clip-path — so a hidden title
    // would never "intersect". Each element is therefore triggered by its
    // parent (never clipped), the moment the parent's top passes 88 % of the
    // screen and the element itself is no lower than the screen's bottom.
    const byTrigger = new Map<Element, HTMLElement[]>();
    const io = new IntersectionObserver(
      (entries) => {
        const hits: HTMLElement[] = [];
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const waiting = byTrigger.get(e.target) ?? [];
          const vh = window.innerHeight;
          const left = waiting.filter((el) => {
            if (el.getBoundingClientRect().top < vh * 0.94) {
              hits.push(el);
              return false;
            }
            return true;
          });
          if (left.length) byTrigger.set(e.target, left);
          else {
            byTrigger.delete(e.target);
            io.unobserve(e.target);
          }
        }
        hits
          .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top || a.getBoundingClientRect().left - b.getBoundingClientRect().left)
          .forEach((el, i) => {
            el.style.setProperty("--d", `${i * 90}ms`);
            show(el);
          });
      },
      { threshold: 0, rootMargin: "0px 0px -12% 0px" },
    );

    const vh = window.innerHeight;
    for (const el of els) {
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.92 && r.bottom > 0) show(el);
      else {
        const t = el.parentElement ?? el;
        byTrigger.set(t, [...(byTrigger.get(t) ?? []), el]);
      }
    }
    byTrigger.forEach((_, t) => io.observe(t));
    // a parent already on screen whose element sits lower (a tall block) is
    // re-checked on scroll
    const recheck = () => {
      const vh = window.innerHeight;
      // at the very end of the page the last rows can never climb higher
      const atEnd = window.scrollY + vh >= document.documentElement.scrollHeight - 4;
      byTrigger.forEach((list, t) => {
        const tr = t.getBoundingClientRect();
        if ((!atEnd && tr.top > vh * 0.88) || tr.bottom < 0) return;
        const left = list.filter((el) => {
          if (el.getBoundingClientRect().top < vh * (atEnd ? 1 : 0.9)) {
            show(el);
            return false;
          }
          return true;
        });
        if (left.length) byTrigger.set(t, left);
        else {
          byTrigger.delete(t);
          io.unobserve(t);
        }
      });
    };
    root.classList.add("rv-ready", "mo-ready");

    // a jump far down (anchor, refresh mid-page) must never leave blocks above hidden
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        recheck();
        for (const el of els) {
          if (el.classList.contains("is-rv")) continue;
          if (el.getBoundingClientRect().bottom < 0) {
            el.style.setProperty("--d", "0ms");
            show(el);
          }
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return null;
}
