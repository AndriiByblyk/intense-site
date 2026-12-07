"use client";

import { ArrowIcon } from "./ArrowIcon";
import { openWin } from "./win/store";

// "Переглянути прайс" + arrow: a pill at the end of the directions bar (SvcNav)
// that opens the whole price list in the shared window (win/WindowHost.tsx,
// PricesBody) — since 7 Dec 2026 the same frame and rules as every window.
export function PriceSheet() {
  return (
    <div className="psheet__cta">
      <button type="button" className="psheet__open" onClick={() => openWin({ kind: "prices" })}>
        Переглянути прайс
        <ArrowIcon className="psheet__arrow" size={18} />
      </button>
    </div>
  );
}
