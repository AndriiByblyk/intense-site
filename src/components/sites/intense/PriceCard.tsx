"use client";

import { ArrowIcon } from "./ArrowIcon";
import { CATEGORIES, TOTAL_ITEMS as TOTAL, plural } from "./prices";
import { openWin } from "./win/store";

// The 8th, last card of the services carousel — a brand "cover" that opens the
// full price list in the shared window (WindowHost → PricesBody).
// Built from the brandbook (18 Dec 2026):
//  · ground — the brand gold gradient running from champagne to ink;
//  · the ≡ motif, large and blind-embossed into the gold;
//  · the "ring" sticker (02-ring-gold): round text around the ≡ mark, slowly turning;
//  · type — the serif from the booking/price list, both words in one style.
// Not a `.services__card`, so the hover/tap price morph and site.js leave it alone.
const RING = "INTENSE · DENTAL CLINIC · ПРАЙС-ЛИСТ · ";

export function PriceCard() {
  const meta = `${TOTAL} ${plural(TOTAL, "послуга", "послуги", "послуг")} · ${CATEGORIES.length} ${plural(CATEGORIES.length, "напрям", "напрями", "напрямів")}`;
  return (
    <button
      type="button"
      className="svc-price"
      onClick={() => openWin({ kind: "prices" })}
      aria-label={`Переглянути прайс: ${meta}`}
      data-reveal
    >
      <span className="svc-price__bars" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>

      <span className="svc-price__top" aria-hidden="true">
        <span className="svc-price__num">08</span>
        <svg className="svc-price__ring" viewBox="0 0 100 100">
          <defs>
            <path id="svc-price-ring" d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0" />
          </defs>
          <circle cx="50" cy="50" r="47" className="svc-price__ring-disc" />
          <g className="svc-price__ring-turn">
            <text>
              <textPath href="#svc-price-ring" textLength="236" lengthAdjust="spacing">
                {RING}
              </textPath>
            </text>
          </g>
          <g className="svc-price__ring-mark">
            <rect x="40" y="40" width="20" height="3.4" />
            <rect x="40" y="48.3" width="20" height="3.4" />
            <rect x="40" y="56.6" width="20" height="3.4" />
          </g>
        </svg>
      </span>

      <span className="svc-price__bottom" aria-hidden="true">
        <span className="svc-price__meta">{meta}</span>
        <span className="svc-price__row">
          <span className="svc-price__title">
            <span>Переглянути</span>
            <span>прайс</span>
          </span>
          <span className="svc-price__go">
            <ArrowIcon size={22} />
          </span>
        </span>
      </span>
    </button>
  );
}
