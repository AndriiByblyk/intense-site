"use client";

import { useEffect, useState } from "react";
import { CATEGORIES } from "./prices";

// All seven directions at a glance, above the service cards: a row of
// pill buttons (name + lowest price on desktop). The active pill has a gold
// border with a flowing gradient; a sheen runs across the pills in a wave.
// A click scrolls the carousel to that card; scrolling the carousel moves the
// highlight (the Carousel's `carousel:change` / `carousel:goto` events).
export function SvcNav({ extra }: { extra?: React.ReactNode }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const root = document.querySelector(".car--services");
    if (!root) return;
    const onChange = (e: Event) => setActive((e as CustomEvent<{ index: number }>).detail.index);
    root.addEventListener("carousel:change", onChange);
    return () => root.removeEventListener("carousel:change", onChange);
  }, []);

  const go = (i: number) => {
    setActive(i);
    document.querySelector(".car--services")?.dispatchEvent(new CustomEvent("carousel:goto", { detail: { index: i } }));
  };

  return (
    <nav className="svc-nav" aria-label="Напрями">
      <ol className="svc-nav__list">
        {CATEGORIES.map((c, i) => (
          <li key={c.id}>
            <button
              type="button"
              className={`svc-nav__item${i === active ? " is-active" : ""}`}
              style={{ "--i": i } as React.CSSProperties}
              aria-current={i === active ? "true" : undefined}
              onClick={() => go(i)}
            >
              <span className="svc-nav__name">{c.short}</span>
              <span className="svc-nav__from">від {c.from}</span>
            </button>
          </li>
        ))}
        {extra && <li className="svc-nav__extra">{extra}</li>}
      </ol>
    </nav>
  );
}
