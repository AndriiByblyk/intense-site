"use client";

import { useEffect, useRef, useState } from "react";
import { SectionMark } from "./motion/SectionMark";
import { GOOGLE_REVIEWS, REVIEWS, type Review } from "./reviewsData";
import { ArrowIcon } from "./ArrowIcon";

// Patient reviews (between the smile gallery and the doctors). Layout taken
// from the lab copy (intense-lab, reference nova-dental), in our type only:
// desktop = 4-column mosaic — a wide clinic photo, the five reviews, a smile
// photo; tablets = 2 columns; phones = the photos drop out and the reviews
// become a swipe slider with a 01/05 counter and arrows (native scroll-snap).
// Texts are short on purpose (reviewsData.ts), so there is no "read more" and
// every card keeps the same height in its row.
// 23 Nov 2026: light block (paper ground, ink type) — `rvm--light`; drop the
// class to go dark. (The ≡ strips at its edges were removed: too intrusive.)
function Stars({ value }: { value: number }) {
  return (
    <span className="rvm-stars" role="img" aria-label={`${value} з 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" aria-hidden="true" className={i < value ? undefined : "is-off"}>
          <path d="M10 1.6l2.6 5.4 5.9.8-4.3 4.1 1 5.9L10 15l-5.2 2.8 1-5.9L1.5 7.8l5.9-.8z" />
        </svg>
      ))}
    </span>
  );
}

function Arrow({ dir }: { dir: "prev" | "next" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {dir === "prev" ? <path d="M19 12H5m6-6-6 6 6 6" /> : <path d="M5 12h14m-6-6 6 6-6 6" />}
    </svg>
  );
}

// Google "G" as a single-colour outline mark (brand-neutral on our palette).
function GoogleMark() {
  return (
    <svg className="rvm-g" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
      <path
        fill="currentColor"
        d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3ZM12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22Zm-5.6-8c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V7.4H3.1a10 10 0 0 0 0 9.2L6.4 14Zm5.6-8c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.1 7.4L6.4 10c.8-2.3 3-4 5.6-4Z"
      />
    </svg>
  );
}

// 2 Dec 2026: a review with `full` gets a "Читати повністю" link that opens
// this dialog (native <dialog>: Esc, focus trap and backdrop for free).
function FullReview({ r, onClose }: { r: Review; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    d.showModal();
    document.documentElement.classList.add("rvd-open");
    return () => document.documentElement.classList.remove("rvd-open");
  }, []);
  return (
    <dialog
      ref={ref}
      className="rvd"
      aria-label={`Відгук: ${r.name}`}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current?.close();
      }}
    >
      <div className="rvd__inner">
        {r.photo && (
          <div className="rvd__photo">
            <img src={r.photo.src} alt={r.photo.alt} decoding="async" />
          </div>
        )}
        <div className="rvd__body">
          <button type="button" className="rvd__close" aria-label="Закрити" onClick={() => ref.current?.close()}>
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
          <Stars value={r.stars} />
          <div className="rvd__who">
            <span className="rvd__name">{r.name}</span>
            <span className="rvd__meta">{r.doctor ? `Лікар: ${r.doctor}` : "Пацієнт INTENSE"}</span>
          </div>
          <div className="rvd__text">
            {(r.full ?? [r.text]).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </dialog>
  );
}

const pad = (n: number) => String(n).padStart(2, "0");

export function Reviews() {
  const listRef = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(0);
  const [open, setOpen] = useState<Review | null>(null);
  const total = REVIEWS.length;

  const slides = () => [...(listRef.current?.querySelectorAll<HTMLElement>(".rvm__slide.is-review") ?? [])];

  // phone slider: which review is in view
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const x = list.scrollLeft;
        const cards = slides();
        let best = 0;
        cards.forEach((c, i) => {
          if (Math.abs(c.offsetLeft - cards[0].offsetLeft - x) < Math.abs(cards[best].offsetLeft - cards[0].offsetLeft - x)) best = i;
        });
        setCur(best);
      });
    };
    list.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      list.removeEventListener("scroll", onScroll);
    };
  }, []);

  const go = (d: number) => {
    const list = listRef.current;
    const cards = slides();
    const t = cards[Math.max(0, Math.min(total - 1, cur + d))];
    if (list && t) list.scrollTo({ left: t.offsetLeft - cards[0].offsetLeft, behavior: "smooth" });
  };

  return (
    <section className="rvm rvm--light" id="section-reviews">
      <div className="container">
        <div className="rvm__head">
          <div className="section-label" data-reveal>
            <SectionMark />
            <span>Відгуки пацієнтів</span>
          </div>
          <div className="rvm__titles">
            <h2 className="rvm__title" data-reveal>
              За кожною усмішкою{"\u00a0"}— <em>своя історія</em>
            </h2>
            <div className="rvm__sub" data-reveal>
              <p>Комфорт. Довіра. Результат. Саме про це розповідають наші пацієнти.</p>
              <a className="rvm__score" href={GOOGLE_REVIEWS.url} target="_blank" rel="noopener noreferrer">
                <b className="rvm__score-num">{GOOGLE_REVIEWS.rating}</b>
                <span className="rvm__score-side">
                  <Stars value={5} />
                  <span className="rvm__score-count">
                    <GoogleMark /> {GOOGLE_REVIEWS.count} відгуків у Google
                  </span>
                </span>
                <span className="rvm__score-go" aria-hidden="true">
                  <ArrowIcon size={18} />
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="rvm__list" ref={listRef}>
          <div className="rvm__slide is-photo is-wide" data-reveal>
            <div className="rvm__card is-photo">
              <img className="rvm__img rvm__img--envelope" src="/sites/intense/reviews/envelope-3120.webp" alt="Пацієнтка тримає фірмовий конверт INTENSE" loading="lazy" decoding="async" />
            </div>
          </div>
          {REVIEWS.map((r, i) => (
            <div className={`rvm__slide is-review${i === 0 ? " is-featured" : ""}`} key={r.name} data-reveal>
              <figure className="rvm__card">
                <div className="rvm__body">
                  <div className="rvm__top">
                    <Stars value={r.stars} />
                    <span className="rvm__quote" aria-hidden="true">
                      “
                    </span>
                  </div>
                  <blockquote className="rvm__text">
                    <p>{r.text}</p>
                  </blockquote>
                  {r.full && (
                    <button type="button" className="rvm__more" onClick={() => setOpen(r)}>
                      Читати повністю
                      <ArrowIcon size={14} />
                    </button>
                  )}
                  {r.reply && (
                    <div className="rvm__reply">
                      <span>Відповідь клініки</span>
                      <p>{r.reply}</p>
                    </div>
                  )}
                </div>
                <figcaption className="rvm__who">
                  {r.photo ? (
                    <img className="rvm__avatar rvm__avatar--photo" src={r.photo.thumb} alt="" loading="lazy" decoding="async" />
                  ) : (
                    <span className="rvm__avatar" aria-hidden="true">
                      {r.name.charAt(0)}
                    </span>
                  )}
                  <span className="rvm__name">{r.name}</span>
                  <span className="rvm__meta">{r.doctor ? `Лікар: ${r.doctor}` : "Пацієнт INTENSE"}</span>
                  <span className="rvm__src" title="Відгук у Google">
                    <GoogleMark />
                  </span>
                </figcaption>
              </figure>
            </div>
          ))}
          <div className="rvm__slide is-photo" data-reveal>
            <div className="rvm__card is-photo">
              <img className="rvm__img rvm__img--reception" src="/sites/intense/reviews/reception-3553b.webp" alt="Тюльпани і пакет INTENSE на рецепції з золотим знаком ≡" loading="lazy" decoding="async" />
            </div>
          </div>
        </div>

        <div className="rvm__nav">
          <span className="rvm__counter" aria-live="polite">
            {pad(cur + 1)}/{pad(total)}
          </span>
          <div className="rvm__btns">
            <button type="button" className="rvm__btn" aria-label="Попередній відгук" disabled={cur === 0} onClick={() => go(-1)}>
              <Arrow dir="prev" />
            </button>
            <button type="button" className="rvm__btn" aria-label="Наступний відгук" disabled={cur === total - 1} onClick={() => go(1)}>
              <Arrow dir="next" />
            </button>
          </div>
        </div>
      </div>
      {open && <FullReview r={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
