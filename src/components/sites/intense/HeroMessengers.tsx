"use client";

import { useEffect, useRef, useState } from "react";
import { CONTACTS, ContactIcon } from "./contacts";

// Hero: a round button beside the CTA. Tap → every messenger rises above it
// in a column (round icons with labels), one after another. Closes on a
// second tap, Escape or a tap outside. Contacts come from contacts.tsx (the
// footer's list); ones the clinic hasn't given yet are shown muted, not links.
export function HeroMessengers() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const list = CONTACTS.filter((c) => c.id !== "email");

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={root} className={`hmsg${open ? " is-open" : ""}`}>
      <ul id="hmsg-list" className="hmsg__list" aria-hidden={!open} inert={!open}>
        {list.map((c, i) => (
          <li key={c.id} style={{ "--i": list.length - 1 - i } as React.CSSProperties}>
            {c.href ? (
              <a
                className="hmsg__item"
                href={c.href}
                {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <span className="hmsg__label">{c.label}</span>
                <span className="hmsg__ico">
                  <ContactIcon id={c.id} />
                </span>
              </a>
            ) : (
              <span className="hmsg__item is-todo" title={`${c.label} — незабаром`}>
                <span className="hmsg__label">
                  {c.label} <small>незабаром</small>
                </span>
                <span className="hmsg__ico">
                  <ContactIcon id={c.id} />
                </span>
              </span>
            )}
          </li>
        ))}
      </ul>
      <button
        ref={btn}
        type="button"
        className="hmsg__btn"
        aria-expanded={open}
        aria-controls="hmsg-list"
        aria-label={open ? "Закрити месенджери" : "Написати в месенджер"}
        onClick={() => setOpen((o) => !o)}
      >
        <svg className="hmsg__chat" viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
          <path
            d="M4 11.5C4 7.4 7.6 4.5 12 4.5s8 2.9 8 7-3.6 7-8 7c-1 0-2-.1-2.9-.4L5 19.5l1.1-3.4A6.4 6.4 0 0 1 4 11.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <svg className="hmsg__x" viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
          <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}
