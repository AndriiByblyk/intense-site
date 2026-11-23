"use client";

import { openBookingFor } from "./booking";
import { ONLINE_PURPOSE } from "./purposes";
import { ArrowIcon } from "./ArrowIcon";

// Footer: "Онлайн-консультація" (moved here from the philosophy bento,
// 23 Nov 2026). Opens the booking window with that purpose already chosen.
export function OnlineConsultButton() {
  return (
    <button type="button" className="ifoot__online" onClick={() => openBookingFor(ONLINE_PURPOSE)}>
      Онлайн-консультація
      <ArrowIcon size={18} />
    </button>
  );
}
