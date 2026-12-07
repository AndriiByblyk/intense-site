// The booking window lives in the shared window host (win/WindowHost.tsx).
import { openWin } from "./win/store";

/** Opens the booking window with a purpose already chosen (the footer's
 *  "Онлайн-консультація"). */
export function openBookingFor(purpose: string) {
  openWin({ kind: "booking", defaults: { purpose } });
}

export function openBooking() {
  openWin({ kind: "booking" });
}

export type BookingRequest = {
  kind: "booking" | "callback";
  source: "block" | "modal" | "call";
  phone: string;
  name?: string;
  doctor?: string;
  purpose?: string;
  website?: string; // honeypot
};

/** Ad campaign the visitor came from, e.g. "instagram / cpc / smile-nov". */
function utm() {
  const q = new URLSearchParams(window.location.search);
  const parts = ["utm_source", "utm_medium", "utm_campaign"].map((k) => q.get(k)).filter(Boolean);
  if (parts.length) sessionStorage.setItem("intense-utm", parts.join(" / "));
  return sessionStorage.getItem("intense-utm") ?? undefined;
}

/** Sends a request to the reception (Telegram via /api/booking). Resolves true when delivered. */
export async function sendBooking(req: BookingRequest): Promise<boolean> {
  try {
    const res = await fetch("/api/booking", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...req, utm: utm() }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export const SEND_FAILED = "Не вдалося надіслати заявку. Спробуйте ще раз за хвилину.";
