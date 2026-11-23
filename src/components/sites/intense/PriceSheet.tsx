"use client";

import { useEffect, useRef } from "react";
import { CATEGORIES, EUR_NOTE, hasEur } from "./prices";

// "Переглянути весь прайс": a pill at the end of the directions bar (SvcNav;
// under the cards until 23 Nov 2026) that opens the
// whole price list in a window (native <dialog>: Esc, focus trap and the
// backdrop come with it). Closes with ×, Esc or a click on the backdrop.
export function PriceSheet() {
  const ref = useRef<HTMLDialogElement>(null);

  const open = () => {
    const d = ref.current;
    if (!d) return;
    d.showModal();
    d.scrollTop = 0;
    document.documentElement.classList.add("is-price-open");
  };
  const close = () => ref.current?.close();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const onClose = () => document.documentElement.classList.remove("is-price-open");
    // a click on the backdrop lands on the <dialog> itself, outside its panel
    const onClick = (e: MouseEvent) => {
      if (e.target === d) d.close();
    };
    d.addEventListener("close", onClose);
    d.addEventListener("click", onClick);
    return () => {
      d.removeEventListener("close", onClose);
      d.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <>
      <div className="psheet__cta">
        <button type="button" className="psheet__open" onClick={open}>
          <span className="psheet__bars" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          Переглянути весь прайс
        </button>
      </div>

      <dialog ref={ref} className="psheet" aria-labelledby="psheet-title">
        <div className="psheet__panel">
          <header className="psheet__head">
            <div>
              <p className="psheet__kicker">INTENSE Dental Clinic</p>
              <h2 id="psheet-title" className="psheet__title">
                Послуги та ціни
              </h2>
            </div>
            <button type="button" className="psheet__close" onClick={close} aria-label="Закрити">
              <i />
              <i />
            </button>
          </header>

          <div className="psheet__body">
            {CATEGORIES.map((c) => (
              <section className="psheet__cat" key={c.id}>
                <h3 className="psheet__cat-title">
                  <span>{c.num}</span>
                  {c.title}
                </h3>
                {c.groups.map((g, gi) => (
                  <div className="psheet__group" key={gi}>
                    {g.title && <p className="psheet__gtitle">{g.title}</p>}
                    <ul>
                      {g.items.map((it, i) => (
                        <li key={i}>
                          <span className="psheet__name">
                            {it.name}
                            {it.note && <small>{it.note}</small>}
                          </span>
                          <b>{it.price}</b>
                        </li>
                      ))}
                    </ul>
                    {g.note && <p className="psheet__note">* {g.note}</p>}
                  </div>
                ))}
                {hasEur(c) && <p className="psheet__note">* {EUR_NOTE}</p>}
              </section>
            ))}
          </div>
        </div>
      </dialog>
    </>
  );
}
