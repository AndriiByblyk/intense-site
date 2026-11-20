// Booking requests from the site → the reception chat in Telegram.
// Called by the booking block, the booking modal and the quick-call button.

import { bookingCard, type Booking } from "@/lib/reception/messages";
import { botConfig, tg } from "@/lib/reception/telegram";

const PHONE_DIGITS = /^\d{9,15}$/;
const KINDS = ["booking", "callback"] as const;
const SOURCES = ["block", "modal", "call"] as const;

// Soft per-instance limit: 5 requests per 10 minutes per IP.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 5;
}

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
  // Only our own pages may post here.
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return Response.json({ ok: false, error: "forbidden" }, { status: 403 });
  }

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return Response.json({ ok: false, error: "bad_request" }, { status: 400 });

  // Honeypot: real visitors never see or fill this field. Pretend it worked.
  if (str(body.website, 200)) return Response.json({ ok: true });

  const kind = KINDS.find((k) => k === body.kind);
  const source = SOURCES.find((s) => s === body.source);
  const phone = str(body.phone, 30);
  const name = str(body.name, 120);
  const purpose = str(body.purpose, 120);
  if (!kind || !source || !PHONE_DIGITS.test(phone.replace(/\D/g, ""))) {
    return Response.json({ ok: false, error: "invalid" }, { status: 422 });
  }
  if (kind === "booking" && (name.length < 2 || !purpose)) {
    return Response.json({ ok: false, error: "invalid" }, { status: 422 });
  }

  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "local";
  if (limited(ip)) return Response.json({ ok: false, error: "too_many" }, { status: 429 });

  const { token, chats } = botConfig();
  if (!token || chats.length === 0) {
    console.error("[booking] TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID are not set — request not delivered");
    return Response.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const booking: Booking = {
    kind,
    source,
    phone,
    name,
    purpose,
    doctor: str(body.doctor, 120),
    utm: str(body.utm, 120),
  };
  const card = bookingCard(booking);

  const results = await Promise.allSettled(
    chats.map((chat_id) =>
      tg("sendMessage", {
        chat_id,
        text: card.text,
        parse_mode: "HTML",
        reply_markup: card.reply_markup,
        link_preview_options: { is_disabled: true },
      }),
    ),
  );
  const failed = results.filter((r): r is PromiseRejectedResult => r.status === "rejected");
  failed.forEach((r) => console.error("[booking]", r.reason));
  if (failed.length === results.length) {
    return Response.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
