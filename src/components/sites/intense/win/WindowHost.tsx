"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { BookingForm } from "../BookingForm";
import { CASES } from "../cases";
import { IntenseLogo } from "../IntenseLogo";
import { ADDRESS_LINE, PHONE_E164, PHONE_LABEL } from "../contacts";
import { CATEGORIES, EUR_NOTE, TOTAL_ITEMS, hasEur, plural } from "../prices";
import { REVIEWS } from "../reviewsData";
import { Stars } from "../Reviews";
import { ArrowIcon } from "../ArrowIcon";
import { Chevron, Pages } from "./Pages";
import { closeWin, openWin, useWin, type WinState } from "./store";

// Every window on the site (7 Dec 2026, user: one set of rules):
//  · one native <dialog>, full screen: focus stays inside, Esc closes, the page
//    under it is inert and does not scroll; focus returns to the opener
//  · the same frame: top bar (wordmark · context · «Закрити»), INTENSE
//    watermark, the same arrival and leave motion
//  · fixed type sizes per breakpoint; nothing scrolls — longer content goes on
//    to the next page sideways (Pages). Exception: the price list, an ordinary
//    list that scrolls down (user, 7 Dec 2026)
const LEAVE_MS = 260;

const STORY_CASES = CASES.filter((c) => c.story);
const num = (id: string) => String(CASES.findIndex((c) => c.id === id) + 1).padStart(2, "0");

export function WindowHost() {
  const st = useWin();
  const ref = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [leaving, setLeaving] = useState(0);
  const isLeaving = !!st && leaving === st.n;

  // keep the dialog open state in step with the store
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const html = document.documentElement;
    if (st && !d.open) {
      opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      // one history entry per open window: the phone's Back button closes it
      // instead of leaving the site
      if (!history.state?.intenseWin) history.pushState({ ...history.state, intenseWin: true }, "");
      d.showModal();
      d.focus();
      html.classList.add("win-open");
    } else if (!st && d.open) {
      d.close();
      html.classList.remove("win-open");
      opener.current?.focus({ preventScroll: true });
      opener.current = null;
    }
  }, [st]);

  // Back button / swipe-back: close without touching history again
  useEffect(() => {
    const onPop = () => {
      if (ref.current?.open) closeWin();
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // closing from the window drops its history entry (→ popstate → closeWin)
  const finish = () => {
    if (history.state?.intenseWin) history.back();
    else closeWin();
  };

  const close = () => {
    if (!st || isLeaving) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return finish();
    setLeaving(st.n);
    window.setTimeout(finish, LEAVE_MS);
  };

  return (
    <dialog
      ref={ref}
      className={`win${st ? ` win--${st.kind}` : ""}${isLeaving ? " is-leaving" : ""}`}
      aria-label={st ? LABEL[st.kind] : undefined}
      tabIndex={-1}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
    >
      {st && <Frame st={st} onClose={close} />}
    </dialog>
  );
}

const LABEL = { booking: "Запис на прийом", case: "Історія кейсу", review: "Відгук пацієнта", prices: "Прайс-лист" } as const;

function Frame({ st, onClose }: { st: NonNullable<WinState>; onClose: () => void }) {
  let context: ReactNode = <span className="win__kicker">{LABEL[st.kind]}</span>;
  let body: ReactNode = null;
  if (st.kind === "booking") body = <BookingBody key={st.n} st={st} />;
  if (st.kind === "case") {
    const at = STORY_CASES.findIndex((c) => c.id === st.id);
    const prev = STORY_CASES[(at - 1 + STORY_CASES.length) % STORY_CASES.length];
    const next = STORY_CASES[(at + 1) % STORY_CASES.length];
    context = (
      <span className="win__nav">
        <button type="button" className="win__navbtn" onClick={() => openWin({ kind: "case", id: prev.id })} aria-label={`Попередній кейс: ${prev.title}`}>
          <Chevron back />
        </button>
        <span className="win__kicker">
          Історія кейсу <b>{at + 1} / {STORY_CASES.length}</b>
        </span>
        <button type="button" className="win__navbtn" onClick={() => openWin({ kind: "case", id: next.id })} aria-label={`Наступний кейс: ${next.title}`}>
          <Chevron />
        </button>
      </span>
    );
    body = <CaseBody key={st.id} id={st.id} />;
  }
  if (st.kind === "review") body = <ReviewBody key={st.index} index={st.index} />;
  if (st.kind === "prices") body = <PricesBody />;

  return (
    <>
      <div className="win__ghost" aria-hidden="true">
        <IntenseLogo intro={false} />
      </div>
      <header className="win__bar">
        <span className="win__brand" aria-hidden="true">
          <IntenseLogo intro={false} />
        </span>
        <div className="win__context">{context}</div>
        <button type="button" className="win__close" onClick={onClose}>
          <span className="win__close-label">Закрити</span>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      </header>
      <div className="win__body">{body}</div>
    </>
  );
}

/* ── booking ─────────────────────────────────────────────────────────── */
function BookingBody({ st }: { st: Extract<WinState, { kind: "booking" }> }) {
  return (
    <div className="wbk">
      <div className="wbk__intro">
        <h2 className="win__title wbk__title">
          Запишіться <em>у&nbsp;зручний час</em>
        </h2>
        <p className="win__lead wbk__lead">Залиште ім’я та номер телефону — адміністратор передзвонить, узгодить дату й підбере лікаря під ваш запит.</p>
        <dl className="wbk__facts">
          <div className="wbk__tel">
            <dt>Телефон</dt>
            <dd>
              <a href={`tel:${PHONE_E164}`}>{PHONE_LABEL}</a>
            </dd>
          </div>
          <div className="wbk__addr">
            <dt>Адреса</dt>
            <dd>{ADDRESS_LINE}</dd>
          </div>
        </dl>
      </div>
      <div className="wbk__panel">
        <BookingForm id="bm" source="modal" defaults={st.defaults} />
      </div>
    </div>
  );
}

/* ── case story ──────────────────────────────────────────────────────── */
function CaseBody({ id }: { id: string }) {
  const c = CASES.find((x) => x.id === id);
  if (!c?.story) return null;
  const s = c.story;
  const v = "?v=1207a";
  return (
    <div className="wcs">
      <figure className="wcs__media">
        <img src={`/sites/intense/cases/case-${c.id}-before.webp${v}`} alt={`${c.title}: до лікування`} decoding="async" />
        <img src={`/sites/intense/cases/case-${c.id}-after.webp${v}`} alt={`${c.title}: після лікування`} decoding="async" />
      </figure>
      <div className="wcs__text">
        <div className="wcs__head">
          <span className="win__label">Кейс {num(c.id)}</span>
          <h2 className="win__title wcs__title">{c.title}</h2>
        </div>
        <Pages className="wcs__pages" label="Історія кейсу">
          {s.facts && (
            <dl className="wcs__facts" style={{ "--n": s.facts.length } as CSSProperties}>
              {s.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          )}
          {(s.complaint ?? s.lead) && (
            <section className="wcs__block">
              <h3 className="win__label">{s.complaint ? "Скарга" : "Історія кейсу"}</h3>
              <p>{s.complaint ?? s.lead}</p>
            </section>
          )}
          {s.findings && (
            <section className="wcs__block">
              <h3 className="win__label">Що виявили</h3>
              <p>{s.findings}</p>
            </section>
          )}
          {(s.treatment ?? s.steps) && (
            <section className="wcs__block">
              <h3 className="win__label">{s.treatment ? "Лікування" : "Етапи"}</h3>
              <ol className="wcs__steps">
                {(s.treatment ?? s.steps)!.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ol>
            </section>
          )}
          <section className="wcs__result">
            <h3 className="win__label">Результат</h3>
            <p>{s.result}</p>
          </section>
        </Pages>
        <button type="button" className="win__cta" onClick={() => openWin({ kind: "booking" })}>
          <span>Хочу такий результат</span>
          <ArrowIcon className="win__cta-arrow" size={18} />
        </button>
      </div>
    </div>
  );
}

/* ── full review ─────────────────────────────────────────────────────── */
function ReviewBody({ index }: { index: number }) {
  const r = REVIEWS[index];
  if (!r) return null;
  return (
    <div className={`wrv${r.photo ? "" : " wrv--nophoto"}`}>
      {r.photo && (
        <figure className="wrv__photo">
          <img src={r.photo.src} alt={r.photo.alt} decoding="async" />
        </figure>
      )}
      <div className="wrv__text">
        <div className="wrv__who">
          {r.photo && <img className="wrv__thumb" src={r.photo.thumb} alt="" aria-hidden="true" />}
          <div>
            <h2 className="wrv__name">{r.name}</h2>
            <span className="wrv__meta">{r.doctor ? `Лікар: ${r.doctor}` : "Пацієнт INTENSE"}</span>
          </div>
          <Stars value={r.stars} />
        </div>
        <Pages className="wrv__pages" label="Відгук">
          {(r.full ?? [r.text]).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </Pages>
      </div>
    </div>
  );
}

/* ── price list ──────────────────────────────────────────────────────── */
// 7 Dec 2026 (user): the price list is an ordinary list that scrolls down —
// the one window whose content scrolls (the bar and the chips stay put).
function PricesBody() {
  const list = useRef<HTMLDivElement>(null);
  const chips = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(CATEGORIES[0]?.id);
  const lock = useRef(0);

  // the lit chip = the category whose title last passed the top of the list
  useEffect(() => {
    const box = list.current;
    if (!box) return;
    const onScroll = () => {
      if (performance.now() < lock.current) return;
      const top = box.getBoundingClientRect().top + 24;
      let id = CATEGORIES[0]?.id;
      for (const c of CATEGORIES) {
        const el = document.getElementById(`wpr-${c.id}`);
        if (el && el.getBoundingClientRect().top <= top) id = c.id;
      }
      // at the very end the last category is lit even if its title is low
      if (box.scrollTop + box.clientHeight >= box.scrollHeight - 2) id = CATEGORIES[CATEGORIES.length - 1]?.id;
      setActive(id);
    };
    box.addEventListener("scroll", onScroll, { passive: true });
    return () => box.removeEventListener("scroll", onScroll);
  }, []);

  // keep the lit chip in view in the phone strip
  useEffect(() => {
    const box = chips.current;
    const el = box?.querySelector<HTMLElement>(".wpr__chip.is-on");
    if (el && box && box.scrollWidth > box.clientWidth) box.scrollTo({ left: el.offsetLeft - 20, behavior: "smooth" });
  }, [active]);

  const jump = (id: string, at: number) => {
    const box = list.current;
    const el = document.getElementById(`wpr-${id}`);
    if (!box || !el) return;
    setActive(id);
    lock.current = at + 900; // the smooth scroll must not relight another chip (at = event time, performance clock)
    box.scrollTo({ top: el.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop - 4, behavior: "smooth" });
  };

  return (
    <div className="wpr">
      <div className="wpr__head">
        <div className="wpr__intro">
          <h2 className="win__title wpr__title">
            Послуги <em>та ціни</em>
          </h2>
          <p className="wpr__meta">
            {TOTAL_ITEMS} {plural(TOTAL_ITEMS, "позиція", "позиції", "позицій")} · {CATEGORIES.length}{" "}
            {plural(CATEGORIES.length, "напрям", "напрями", "напрямів")}
          </p>
        </div>
        <div className="wpr__chips" aria-label="Напрями" ref={chips}>
          {CATEGORIES.map((c) => (
            <button key={c.id} type="button" aria-current={active === c.id || undefined} className={`wpr__chip${active === c.id ? " is-on" : ""}`} onClick={(e) => jump(c.id, e.timeStamp)}>
              <span className="wpr__chip-num">{c.num}</span>
              <span className="wpr__chip-name">{c.title}</span>
              <span className="wpr__chip-from">від {c.from}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="wpr__list" ref={list} tabIndex={0} aria-label="Прайс-лист">
        {CATEGORIES.map((c) => (
          <section className="wpr__cat" key={c.id}>
            <h3 className="wpr__cat-title" id={`wpr-${c.id}`}>
              <span className="wpr__cat-num">{c.num}</span>
              <span className="wpr__cat-name">{c.title}</span>
              <span className="wpr__cat-from">від {c.from}</span>
            </h3>
            {c.groups.map((g, gi) => (
              <div className="wpr__group" key={gi}>
                {g.title && <p className="win__label wpr__gtitle">{g.title}</p>}
                <ul>
                  {g.items.map((it, i) => (
                    <li key={i}>
                      <span className="wpr__name">
                        {it.name}
                        {it.note && <small>{it.note}</small>}
                      </span>
                      <b>{it.price}</b>
                    </li>
                  ))}
                </ul>
                {g.note && <p className="wpr__note">* {g.note}</p>}
              </div>
            ))}
            {hasEur(c) && <p className="wpr__note">* {EUR_NOTE}</p>}
          </section>
        ))}
        <div className="wpr__end">
          <p className="wpr__end-text">Не знаєте, що саме потрібно? Почніть із консультації — лікар складе план і назве вартість.</p>
          <button type="button" className="wpr__book" onClick={() => openWin({ kind: "booking", defaults: { purpose: "Консультація" } })}>
            Записатися на консультацію
            <ArrowIcon size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
