"use client";

import { useEffect, useRef, useState } from "react";
import { SectionMark } from "./motion/SectionMark";
import { GOOGLE_REVIEWS, REVIEWS } from "./reviewsData";

// Patient reviews (between the smile gallery and the doctors). Layout taken
// from the lab copy (intense-lab, reference nova-dental), in our type only:
// desktop = 4-column mosaic — a wide clinic photo, the five reviews, a smile
// photo; tablets = 2 columns; phones = the photos drop out and the reviews
// become a swipe slider with a 01/05 counter and arrows (native scroll-snap).
// Texts are short on purpose (reviewsData.ts), so there is no "read more" and
// every card keeps the same height in its row.
// 23 Nov 2026: light block (paper ground, ink type) framed by the brandbook's
// ≡ strip at the top and bottom edge — `rvm--light`; drop the class to go dark.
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

const pad = (n: number) => String(n).padStart(2, "0");

export function Reviews() {
  const listRef = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(0);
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
      {/* brandbook motif ≡ as a narrow strip between blocks (top and bottom edge) */}
      <div className="rvm__strip" aria-hidden="true" />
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
                <b>{GOOGLE_REVIEWS.rating}</b>
                <Stars value={5} />
                <span>
                  {GOOGLE_REVIEWS.count} відгуків у Google <span aria-hidden="true">↗</span>
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="rvm__list" ref={listRef}>
          <div className="rvm__slide is-photo is-wide" data-reveal>
            <div className="rvm__card is-photo">
              <img src="/sites/intense/reviews/micro.webp" alt="Лікування під операційним мікроскопом в INTENSE" loading="lazy" decoding="async" />
            </div>
          </div>
          {REVIEWS.map((r) => (
            <div className="rvm__slide is-review" key={r.name} data-reveal>
              <figure className="rvm__card">
                <div className="rvm__body">
                  <Stars value={r.stars} />
                  <blockquote className="rvm__text">
                    <p>{r.text}</p>
                  </blockquote>
                  {r.reply && (
                    <div className="rvm__reply">
                      <span>Відповідь клініки</span>
                      <p>{r.reply}</p>
                    </div>
                  )}
                </div>
                <figcaption className="rvm__who">
                  <span className="rvm__avatar" aria-hidden="true">
                    {r.name.charAt(0)}
                  </span>
                  <span className="rvm__name">{r.name}</span>
                  <span className="rvm__meta">{r.doctor ? `Лікар: ${r.doctor}` : "Відгук у Google"}</span>
                </figcaption>
              </figure>
            </div>
          ))}
          <div className="rvm__slide is-photo" data-reveal>
            <div className="rvm__card is-photo">
              <img src="/sites/intense/reviews/smile.webp" alt="Усмішка після керамічних вінірів, кейс INTENSE" loading="lazy" decoding="async" />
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
      <div className="rvm__strip" aria-hidden="true" />
    </section>
  );
}
