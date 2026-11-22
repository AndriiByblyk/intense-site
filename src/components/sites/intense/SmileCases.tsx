"use client";

import { useState } from "react";
import { CompareReveal } from "./CompareReveal";
import { Carousel } from "./Carousel";
import { CASES, CASE_DIRS, type CaseDir } from "./cases";

// Smile gallery cases with a direction filter (chips with counts). Changing
// the filter remounts the carousel with only that direction's cases; card
// numbers count within the filtered list, story windows keep their global id.
export function SmileCases() {
  const [dir, setDir] = useState<CaseDir | "all">("all");
  const list = dir === "all" ? CASES : CASES.filter((c) => c.dir === dir);
  const chips = [
    { id: "all" as const, label: "Усі", count: CASES.length },
    ...CASE_DIRS.map((d) => ({ id: d.id, label: d.label, count: CASES.filter((c) => c.dir === d.id).length })),
  ].filter((c) => c.count > 0);

  return (
    <>
      <div className="case-filter" role="group" aria-label="Напрям">
        {chips.map((c) => (
          <button
            key={c.id}
            type="button"
            className={`case-filter__chip${dir === c.id ? " is-active" : ""}`}
            aria-pressed={dir === c.id}
            onClick={() => setDir(c.id)}
          >
            {c.label}
            <span className="case-filter__count">{c.count}</span>
          </button>
        ))}
      </div>
      <Carousel key={dir} name="smile" centreStart={list.length > 2 ? 1 : 0} clickToFront ignore=".cmp__handle, .smile-slide__btn" label="Галерея усмішок">
        {list.map((c, i) => (
          <div className="smile-card" key={c.id}>
            {/* phones: number + service name above the photo (the caption
                below then carries only the description) */}
            <div className="case-head" aria-hidden="true">
              <span className="case-cap__num">{String(i + 1).padStart(2, "0")}</span>
              <strong className="case-cap__title">{c.title}</strong>
            </div>
            <CompareReveal
              before={`/sites/intense/cases/case-${c.id}-before.webp`}
              after={`/sites/intense/cases/case-${c.id}-after.webp`}
              alt={c.title}
            />
            {/* Case caption: over the photo's top-left on desktop, under it on phones */}
            <div className="smile-slide__text case-cap">
              <span className="case-cap__num">{String(i + 1).padStart(2, "0")}</span>
              <strong className="case-cap__title">{c.title}</strong>
              <span className="case-cap__text">{c.caption}</span>
            </div>
            {/* "Story" pill: gold ≡ mark, label, arrow. Opens the case story.
                Only for cases the clinic has written a story for. */}
            {c.story && <button type="button" className="smile-slide__btn case-btn" data-modal={`modal-history-${CASES.indexOf(c) + 1}`}>
              <span className="case-btn__mark" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="case-btn__label">Історія кейсу</span>
              <span className="case-btn__arrow" aria-hidden="true">→</span>
            </button>}
          </div>
        ))}
      </Carousel>
    </>
  );
}
