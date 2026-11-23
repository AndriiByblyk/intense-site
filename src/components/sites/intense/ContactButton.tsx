"use client";

import { openContact } from "./CallButton";

// Footer: "Кнопка зв'язку" — opens the same callback window as the floating
// round button (which hides from the booking block down).
export function ContactButton() {
  return (
    <button type="button" className="fcontact" onClick={openContact}>
      <span className="fcontact__ico" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
          <path
            d="M6.6 3.5h2.3l1.4 4.1-2 1.4a12 12 0 0 0 6.7 6.7l1.4-2 4.1 1.4v2.3c0 1.1-.9 2-2 2C10.8 19.4 4.6 13.2 4.6 5.5c0-1.1.9-2 2-2Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      Кнопка зв’язку
    </button>
  );
}
