"use client";

import { useEffect, useRef, useState } from "react";
import { openBooking, SEND_FAILED, sendBooking } from "./booking";
import { ArrowIcon } from "./ArrowIcon";
import { PHONE_E164, PHONE_LABEL } from "./contacts";

// Clinic number: a direct "call" link in the panel.
const PHONE: { href: string; label: string } | null = { href: `tel:${PHONE_E164}`, label: PHONE_LABEL };

const WAIT = 30; // seconds promised in the window

const INSTAGRAM = "https://www.instagram.com/intense.dental.clinic";

const OPEN_EVENT = "intense:contact";
/** Opens the contact window from anywhere (the footer button). */
export const openContact = () => window.dispatchEvent(new Event(OPEN_EVENT));

// Floating contact button (23 Nov 2026, replaces the pulsing tooth): a calm
// round button with a handset — no pulse, no idle motion. Fixed on every
// screen; it steps aside once the booking block at the bottom comes into view
// (that block is the same action, bigger). Click opens the callback window;
// after sending, a 30-second countdown ring.
export function CallButton() {
  const [open, setOpen] = useState(false);
  const [left, setLeft] = useState<number | null>(null); // countdown after submit
  const [error, setError] = useState(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  // Shown only after the hero; hidden again near the booking block (and
  // below it: the footer has its own contact button). 23 Nov 2026.
  const [away, setAway] = useState(false);
  const wasAway = useRef(false);
  const opener = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const onOpen = () => {
      opener.current = document.activeElement as HTMLElement | null;
      setOpen(true);
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);
  useEffect(() => {
    const bk = document.getElementById("section-booking");
    const hero = document.querySelector(".ihero");
    if (!bk) return;
    let raf = 0;
    const check = () => {
      raf = 0;
      // hidden over the hero (it has its own CTA + messengers button) and
      // from the booking block down; on screen everywhere in between
      const overHero = !!hero && hero.getBoundingClientRect().bottom > window.innerHeight * 0.4;
      const a = overHero || bk.getBoundingClientRect().top < window.innerHeight * 0.85;
      setAway(a);
      // the window closes with the button — only at the moment it hides, so the
      // footer's contact button can still open it down there
      if (a && !wasAway.current) setOpen(false);
      wasAway.current = a;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  useEffect(() => {
    if (!open) return;
    if (left === null) inputRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        (opener.current ?? btnRef.current)?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, left]);

  // Phones: keep the panel just above the on-screen keyboard. The layout
  // viewport doesn't shrink when the keyboard opens, the visual one does.
  const panelRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const vv = window.visualViewport;
    const panel = panelRef.current;
    if (!open || !vv || !panel) return;
    const place = () => {
      const covered = Math.max(0, window.innerHeight - (vv.height + vv.offsetTop));
      panel.style.setProperty("--kb", `${Math.round(covered)}px`);
    };
    place();
    vv.addEventListener("resize", place);
    vv.addEventListener("scroll", place);
    return () => {
      vv.removeEventListener("resize", place);
      vv.removeEventListener("scroll", place);
      panel.style.setProperty("--kb", "0px");
    };
  }, [open]);

  // Countdown.
  useEffect(() => {
    if (left === null || left <= 0) return;
    const t = window.setTimeout(
      () => setLeft((s) => (s === null ? s : s - 1)),
      1000,
    );
    return () => window.clearTimeout(t);
  }, [left]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    const v = inputRef.current?.value ?? "";
    if (!/^(\s*)?(\+)?([- _():=+]?\d[- _():=+]?){9,14}(\s*)?$/.test(v)) {
      setError(true);
      inputRef.current?.focus();
      return;
    }
    setError(false);
    setFailed(false);
    setSending(true);
    const ok = await sendBooking({ kind: "callback", source: "call", phone: v });
    setSending(false);
    if (!ok) {
      setFailed(true);
      return;
    }
    setLeft(WAIT);
  };

  const close = () => {
    setOpen(false);
    (opener.current ?? btnRef.current)?.focus();
  };

  const mmss = (s: number) => `00:${String(s).padStart(2, "0")}`;

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        className={`qcall${open ? " is-open" : ""}${away ? " is-away" : ""}`}
        aria-expanded={open}
        aria-controls="qcall-panel"
        aria-label={open ? "Закрити" : "Зв’язатися з нами"}
        aria-hidden={away || undefined}
        tabIndex={away ? -1 : undefined}
        onClick={() => {
          opener.current = null;
          setOpen((o) => !o);
        }}
      >
        <svg className="qcall__icon" viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
          <path
            d="M6.6 3.5h2.3l1.4 4.1-2 1.4a12 12 0 0 0 6.7 6.7l1.4-2 4.1 1.4v2.3c0 1.1-.9 2-2 2C10.8 19.4 4.6 13.2 4.6 5.5c0-1.1.9-2 2-2Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
        <svg className="qcall__x" viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
          <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </button>

      <div className="qcall__hint" aria-hidden="true">
        Зв’язатися з нами
      </div>

      <div
        id="qcall-panel"
        ref={panelRef}
        className={`qpanel${open ? " is-open" : ""}`}
        role="dialog"
        aria-label="Зв’язатися з нами"
        aria-hidden={!open}
        inert={!open}
      >
        <button
          type="button"
          className="qpanel__close"
          aria-label="Закрити"
          onClick={close}
        >
          <i />
          <i />
        </button>

        {left === null ? (
          <form className="qpanel__form" onSubmit={submit} noValidate>
            <div className="qpanel__head">
              <span className="qpanel__timer" aria-hidden="true">
                <svg viewBox="0 0 44 44">
                  <circle cx="22" cy="22" r="20" />
                </svg>
                <b>30</b>
                <small>сек</small>
              </span>
              <div>
                <p className="qpanel__title">Зв’язатися з нами</p>
                <p className="qpanel__desc">
                  Залиште номер — адміністратор INTENSE передзвонить за 30 секунд.
                </p>
              </div>
            </div>
            <div className={`qpanel__field${error ? " is-error" : ""}`}>
              <label className="sr-only" htmlFor="qcall-phone">
                Номер телефону
              </label>
              <input
                ref={inputRef}
                id="qcall-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+380 __ ___ __ __"
                aria-invalid={error}
                aria-describedby={error ? "qcall-err" : undefined}
                defaultValue="+380 "
                onFocus={(e) => {
                  const el = e.currentTarget;
                  if (!el.value.trim()) el.value = "+380 ";
                  requestAnimationFrame(() => el.setSelectionRange(el.value.length, el.value.length));
                }}
                onInput={(e) => {
                  // keep the +380 prefix: typing starts right after it
                  const el = e.currentTarget;
                  if (!el.value.startsWith("+380")) {
                    const rest = el.value.replace(/^\+?3?8?0?\s*/, "");
                    el.value = "+380 " + rest;
                  }
                  if (error) setError(false);
                  if (failed) setFailed(false);
                }}
              />
              <button type="submit" className="qpanel__send" disabled={sending} aria-busy={sending}>
                {sending ? "Надсилаю…" : "Чекаю дзвінка"}
              </button>
            </div>
            {(error || failed) && (
              <span id="qcall-err" className="qpanel__err" role="alert">
                {error ? "Перевірте номер телефону" : SEND_FAILED}
              </span>
            )}
            <div className="qpanel__more">
              {PHONE && (
                <a href={PHONE.href}>Або зателефонуйте: <span className="nowrap">{PHONE.label}</span></a>
              )}
              <a className="qpanel__ig" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
                Написати в Instagram ↗
              </a>
              <button
                type="button"
                className="qpanel__alt"
                onClick={() => {
                  setOpen(false);
                  openBooking();
                }}
              >
                Записатися онлайн <ArrowIcon size={15} className="qpanel__alt-arrow" />
              </button>
            </div>
          </form>
        ) : (
          <div className="qpanel__wait" aria-live="polite">
            <span
              className={`qpanel__timer is-running${left === 0 ? " is-done" : ""}`}
              style={{ "--p": (WAIT - left) / WAIT } as React.CSSProperties}
              aria-hidden="true"
            >
              <svg viewBox="0 0 44 44">
                <circle cx="22" cy="22" r="20" />
                <circle
                  className="qpanel__timer-run"
                  cx="22"
                  cy="22"
                  r="20"
                  pathLength={100}
                />
              </svg>
              <b>{left}</b>
              <small>сек</small>
            </span>
            {left > 0 ? (
              <p>
                <b>Вже телефонуємо.</b> Тримайте телефон поруч — {mmss(left)}
              </p>
            ) : (
              <p>
                <b>Дякуємо!</b> Якщо дзвінок ще не надійшов, адміністратор
                зателефонує найближчим часом.
              </p>
            )}
          </div>
        )}
      </div>
    </>
  );
}
