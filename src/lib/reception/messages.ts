// What the reception sees in Telegram: the request card and its status section.
//
// A card has two parts. The top (client data) is sent once as HTML and never
// changes. Under the SEPARATOR line sits the status section, rebuilt on every
// button press: current status, a short history, hashtags for search. The
// state lives in the message itself, so the bot needs no database.

import { escapeHtml, type Entity, type Keyboard } from "./telegram";

export type Booking = {
  kind: "booking" | "callback";
  source: "block" | "modal" | "call";
  name?: string;
  phone: string;
  doctor?: string;
  purpose?: string;
  utm?: string;
  test?: boolean;
};

export type Status = "new" | "taken" | "booked" | "noanswer" | "spam";

const SEPARATOR = "┈┈┈┈┈┈┈┈┈┈┈┈┈┈";
const TZ = "Europe/Kyiv";

const SOURCES: Record<Booking["source"], string> = {
  block: "форма «Запис на прийом»",
  modal: "вікно «Запланувати консультацію»",
  call: "кнопка «Передзвонимо за 30 секунд»",
};

// ── time ─────────────────────────────────────────────────────────────

export function kyivTime(d = new Date()) {
  return new Intl.DateTimeFormat("uk-UA", { timeZone: TZ, hour: "2-digit", minute: "2-digit" }).format(d);
}

function kyivStamp(d = new Date()) {
  const day = new Intl.DateTimeFormat("uk-UA", { timeZone: TZ, weekday: "short", day: "numeric", month: "long" }).format(d);
  return `${day.charAt(0).toUpperCase()}${day.slice(1)} · ${kyivTime(d)}`;
}

/** Clinic hours: Mon–Fri 9–19, Sat 9–17, Sun closed. */
export function isOpenNow(d = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: TZ, weekday: "short", hour: "numeric", hour12: false }).formatToParts(d);
  const wd = parts.find((p) => p.type === "weekday")?.value ?? "";
  const h = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  if (wd === "Sun") return false;
  if (wd === "Sat") return h >= 9 && h < 17;
  return h >= 9 && h < 19;
}

// ── phone ────────────────────────────────────────────────────────────

/** "067 123 4567" / "+380671234567" → "+380 67 123 45 67" */
export function formatPhone(raw: string) {
  let d = raw.replace(/\D/g, "");
  if (d.length === 10 && d.startsWith("0")) d = "38" + d;
  if (d.length === 9) d = "380" + d;
  if (d.length === 12 && d.startsWith("380")) {
    return `+${d.slice(0, 3)} ${d.slice(3, 5)} ${d.slice(5, 8)} ${d.slice(8, 10)} ${d.slice(10)}`;
  }
  return `+${d}`;
}

// ── the card ─────────────────────────────────────────────────────────

export function bookingCard(b: Booking, now = new Date()) {
  const e = escapeHtml;
  const phone = formatPhone(b.phone);
  const lines: string[] = [];

  if (b.test) lines.push("🧪 <i>Тестова заявка — перевірка бота</i>", "");

  if (b.kind === "callback") {
    lines.push("🔔 <b>INTENSE · Передзвонити клієнту</b>", "");
    lines.push(`📞 <b>${phone}</b>`);
    lines.push(
      isOpenNow(now)
        ? "⏱ Клієнт чекає дзвінка <b>просто зараз</b> — на сайті йде відлік 30 секунд"
        : "🌙 Заявка поза робочим часом — передзвоніть, щойно клініка відкриється",
    );
  } else {
    lines.push("🦷 <b>INTENSE · Новий запис</b>", "");
    lines.push(`👤 <b>${e(b.name || "Без імені")}</b>`);
    lines.push(`📞 ${phone}`, "");
    lines.push(`🩺 <b>Мета:</b> ${e(b.purpose || "не вказано")}`);
    lines.push(`👨‍⚕️ <b>Лікар:</b> ${b.doctor ? e(b.doctor) : "будь-який — підібрати"}`);
  }

  lines.push("");
  lines.push(`🕐 ${kyivStamp(now)}`);
  lines.push(`📍 Сайт → ${SOURCES[b.source]}`);
  if (b.utm) lines.push(`📣 Реклама: ${e(b.utm)}`);

  const head = lines.join("\n");
  const urgent = b.kind === "callback";
  const status = statusSection(urgent ? "new-urgent" : "new", [], undefined, urgent ? "#дзвінок" : "#запис");
  return {
    text: `${head}\n\n${SEPARATOR}\n${status.htmlText}`,
    reply_markup: keyboard("new"),
  };
}

// ── status section ───────────────────────────────────────────────────

type StatusKey = Status | "new-urgent";

const STATUS_VIEW: Record<StatusKey, { title: string; note: string; tag: string }> = {
  "new-urgent": { title: "🔴 Терміново", note: "ще ніхто не взяв", tag: "#нова" },
  new: { title: "🟡 Нова заявка", note: "чекає адміністратора", tag: "#нова" },
  taken: { title: "🟠 В роботі", note: "", tag: "#в_роботі" },
  booked: { title: "✅ Записано на прийом", note: "", tag: "#записано" },
  noanswer: { title: "📵 Не дозвонились", note: "", tag: "#не_дозвонились" },
  spam: { title: "🚫 Спам / помилка", note: "", tag: "#спам" },
};

const HISTORY_LABEL: Record<Status, string> = {
  new: "↩️ повернуто в нові",
  taken: "🙋 в роботі",
  booked: "✅ записано",
  noanswer: "📵 не дозвонились",
  spam: "🚫 спам",
};

/** Plain-text status section + the entities that style it (offsets local to the section). */
function statusSection(key: StatusKey, history: string[], who?: string, kindTag = "") {
  const v = STATUS_VIEW[key];
  const note = who ? `${who} · ${kyivTime()}` : v.note;
  const title = v.title;
  const first = note ? `${title} — ${note}` : title;
  const tags = [kindTag, v.tag].filter(Boolean).join(" ");
  const parts = [first, ...history.slice(-5), tags];
  const text = parts.join("\n");

  const entities: Entity[] = [{ type: "bold", offset: 0, length: title.length }];
  if (history.length) {
    const start = first.length + 1;
    const len = history.slice(-5).join("\n").length;
    entities.push({ type: "italic", offset: start, length: len });
  }
  let off = text.length - tags.length;
  for (const t of tags.split(" ")) {
    entities.push({ type: "hashtag", offset: off, length: t.length });
    off += t.length + 1;
  }
  // HTML version for the first send (no history, so only bold + tags).
  const htmlText = `<b>${title}</b>${note ? ` — ${note}` : ""}\n${tags}`;
  return { text, entities, htmlText };
}

/**
 * Rebuild a card after a button press. Takes the message as Telegram returned
 * it (text + entities), keeps everything above the separator untouched and
 * replaces the status section.
 */
export function restatus(text: string, entities: Entity[], status: Status, who: string) {
  const cut = text.indexOf(SEPARATOR);
  if (cut < 0) return null;
  const head = text.slice(0, cut + SEPARATOR.length + 1); // incl. the newline
  const oldSection = text.slice(head.length).split("\n");
  const history = oldSection.filter((l) => l.startsWith("· "));
  history.push(`· ${kyivTime()}  ${who} — ${HISTORY_LABEL[status]}`);
  const kindTag = text.includes("INTENSE · Передзвонити") ? "#дзвінок" : "#запис";

  const s = statusSection(status, history, status === "new" ? undefined : who, kindTag);
  const kept = entities.filter((en) => en.offset + en.length <= cut);
  const shifted = s.entities.map((en) => ({ ...en, offset: en.offset + head.length }));
  return {
    text: head + s.text,
    entities: [...kept, ...shifted],
    reply_markup: keyboard(status),
  };
}

export function keyboard(status: Status): Keyboard {
  switch (status) {
    case "new":
      return {
        inline_keyboard: [
          [{ text: "🙋 Беру в роботу", callback_data: "st:taken" }],
          [{ text: "🚫 Спам", callback_data: "st:spam" }],
        ],
      };
    case "taken":
      return {
        inline_keyboard: [
          [
            { text: "✅ Записали", callback_data: "st:booked" },
            { text: "📵 Не дозвонились", callback_data: "st:noanswer" },
          ],
          [{ text: "↩️ Повернути в нові", callback_data: "st:new" }],
        ],
      };
    case "noanswer":
      return {
        inline_keyboard: [
          [
            { text: "🔁 Набрати ще раз", callback_data: "st:taken" },
            { text: "✅ Записали", callback_data: "st:booked" },
          ],
        ],
      };
    case "booked":
    case "spam":
      return { inline_keyboard: [[{ text: "✏️ Змінити статус", callback_data: "st:taken" }]] };
  }
}

export const TOAST: Record<Status, string> = {
  new: "Заявку повернуто в нові",
  taken: "Заявка ваша — зателефонуйте клієнту 📞",
  booked: "Чудово, клієнта записано ✨",
  noanswer: "Позначено. Спробуйте набрати пізніше",
  spam: "Позначено як спам",
};
