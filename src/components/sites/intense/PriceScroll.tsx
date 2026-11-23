"use client";

import { useEffect } from "react";

// Service cards: the price list scrolls inside the card (surgery has ~1 200 px
// of prices in a 330 px window). For every `.svc__scroll` this keeps
//  - `.has-more` while the list is longer than its window,
//  - `.is-end` once you reach the bottom (the fade and "Гортайте" go),
//  - `--thumb` / `--thumb-h` for the gold rail on the right,
// and lets the rail be dragged (or tapped) to move through the list.
export function PriceScroll() {
  useEffect(() => {
    const boxes = Array.from(document.querySelectorAll<HTMLElement>(".svc__scroll"));
    const offs: (() => void)[] = [];
    for (const box of boxes) {
      const list = box.querySelector<HTMLElement>(".svc__prices");
      const rail = box.querySelector<HTMLElement>(".svc__rail");
      const more = box.querySelector<HTMLElement>(".svc__more b");
      if (!list || !rail) continue;
      // room from the bottom of the card up to just under the title
      const card = box.closest<HTMLElement>(".svc");
      const title = card?.querySelector<HTMLElement>(".svc__titlerow, .svc__title");
      const fit = () => {
        if (!card || !title) return;
        const room = box.getBoundingClientRect().bottom - title.getBoundingClientRect().bottom - 18;
        if (room > 120) box.style.setProperty("--svc-list-h", `${Math.floor(room)}px`);
      };
      fit();
      const update = () => {
        const max = list.scrollHeight - list.clientHeight;
        const h = list.scrollHeight ? list.clientHeight / list.scrollHeight : 1;
        // rows slide in by 8 px while closed: ignore that much
        box.classList.toggle("has-more", max > 12);
        box.classList.toggle("is-end", list.scrollTop >= max - 12);
        box.style.setProperty("--thumb-h", `${Math.max(h * 100, 12).toFixed(2)}%`);
        box.style.setProperty("--thumb", max > 0 ? (list.scrollTop / max).toFixed(4) : "0");
      };
      const toRail = (y: number) => {
        const r = rail.getBoundingClientRect();
        const k = Math.min(1, Math.max(0, (y - r.top) / r.height));
        list.scrollTop = k * (list.scrollHeight - list.clientHeight);
      };
      let drag = false;
      const down = (e: PointerEvent) => {
        e.stopPropagation();
        e.preventDefault();
        drag = true;
        rail.setPointerCapture(e.pointerId);
        rail.classList.add("is-drag");
        toRail(e.clientY);
      };
      const move = (e: PointerEvent) => drag && toRail(e.clientY);
      const up = () => {
        drag = false;
        rail.classList.remove("is-drag");
      };
      const stop = (e: Event) => e.stopPropagation();
      const step = (e: Event) => {
        e.stopPropagation();
        list.scrollBy({ top: list.clientHeight * 0.8, behavior: "smooth" });
      };
      list.addEventListener("scroll", update, { passive: true });
      rail.addEventListener("pointerdown", down);
      rail.addEventListener("pointermove", move);
      rail.addEventListener("pointerup", up);
      rail.addEventListener("pointercancel", up);
      rail.addEventListener("click", stop);
      more?.addEventListener("click", step);
      const ro = new ResizeObserver(() => {
        fit();
        update();
      });
      ro.observe(list);
      if (card) ro.observe(card);
      // the open/close transition changes the rows' offset: measure again after it
      card?.addEventListener("transitionend", update);
      update();
      offs.push(() => {
        list.removeEventListener("scroll", update);
        rail.removeEventListener("pointerdown", down);
        rail.removeEventListener("pointermove", move);
        rail.removeEventListener("pointerup", up);
        rail.removeEventListener("pointercancel", up);
        rail.removeEventListener("click", stop);
        more?.removeEventListener("click", step);
        ro.disconnect();
        card?.removeEventListener("transitionend", update);
      });
    }
    return () => offs.forEach((f) => f());
  }, []);
  return null;
}
