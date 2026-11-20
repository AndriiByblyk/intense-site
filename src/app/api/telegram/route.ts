// Telegram webhook for the reception bot: status buttons on request cards
// and a few commands (/start, /id, /test, /help).

import { bookingCard, restatus, TOAST, type Status } from "@/lib/reception/messages";
import { botConfig, escapeHtml, personName, tg, type TgMessage, type TgUpdate } from "@/lib/reception/telegram";

const STATUSES: Status[] = ["new", "taken", "booked", "noanswer", "spam"];

export async function POST(request: Request) {
  const { token, chats, secret } = botConfig();
  if (!token || !secret) return new Response("not configured", { status: 503 });
  if (request.headers.get("x-telegram-bot-api-secret-token") !== secret) {
    return new Response("forbidden", { status: 403 });
  }

  const update = (await request.json().catch(() => null)) as TgUpdate | null;
  if (!update) return new Response("ok");

  try {
    if (update.callback_query) await onButton(update.callback_query, chats);
    else if (update.message?.text) await onCommand(update.message, chats);
  } catch (err) {
    // Always answer 200, otherwise Telegram keeps retrying the same update.
    console.error("[telegram]", err);
  }
  return new Response("ok");
}

async function onButton(q: NonNullable<TgUpdate["callback_query"]>, chats: string[]) {
  const msg = q.message;
  const status = STATUSES.find((s) => `st:${s}` === q.data);
  if (!msg?.text || !status) {
    await tg("answerCallbackQuery", { callback_query_id: q.id });
    return;
  }
  // Buttons work only in the reception chat(s) (and on /test cards anywhere).
  const isTest = msg.text.includes("Тестова заявка");
  if (!isTest && !chats.includes(String(msg.chat.id))) {
    await tg("answerCallbackQuery", { callback_query_id: q.id, text: "Цей чат не підключено до рецепції", show_alert: true });
    return;
  }

  const next = restatus(msg.text, msg.entities ?? [], status, personName(q.from));
  if (!next) {
    await tg("answerCallbackQuery", { callback_query_id: q.id });
    return;
  }
  await tg("editMessageText", {
    chat_id: msg.chat.id,
    message_id: msg.message_id,
    text: next.text,
    entities: next.entities,
    reply_markup: next.reply_markup,
    link_preview_options: { is_disabled: true },
  });
  await tg("answerCallbackQuery", { callback_query_id: q.id, text: TOAST[status] });
}

async function onCommand(m: TgMessage, chats: string[]) {
  const cmd = m.text!.trim().split(/[\s@]/)[0].toLowerCase();
  const chatId = String(m.chat.id);
  const connected = chats.includes(chatId);
  const reply = (text: string) =>
    tg("sendMessage", { chat_id: m.chat.id, text, parse_mode: "HTML", link_preview_options: { is_disabled: true } });

  switch (cmd) {
    case "/start":
    case "/help":
      await reply(
        [
          "🦷 <b>Рецепція INTENSE</b>",
          "",
          "Я приношу сюди заявки з сайту клініки:",
          "• 🦷 <b>запис на прийом</b> — ім’я, телефон, мета візиту, лікар",
          "• 🔔 <b>«Передзвонимо за 30 секунд»</b> — клієнт чекає дзвінка просто зараз",
          "",
          "Під кожною заявкою є кнопки: <b>Беру в роботу → Записали / Не дозвонились</b>. " +
            "Статус і хто взяв заявку видно всім у чаті, а хештеги #нова #в_роботі #записано допомагають шукати.",
          "",
          connected
            ? "✅ Цей чат підключено — заявки приходять сюди."
            : `⚙️ Цей чат ще не підключено. Його ID: <code>${escapeHtml(chatId)}</code>\nДодайте його у змінну <code>TELEGRAM_CHAT_ID</code> на Vercel.`,
          "",
          "/test — надіслати тестову заявку\n/id — показати ID чату",
        ].join("\n"),
      );
      break;
    case "/id":
      await reply(
        `🆔 ID цього чату: <code>${escapeHtml(chatId)}</code>\n${connected ? "✅ Підключено до рецепції" : "⚙️ Ще не підключено"}`,
      );
      break;
    case "/test": {
      const card = bookingCard({
        kind: Math.random() < 0.5 ? "booking" : "callback",
        source: "block",
        name: "Олена Коваль",
        phone: "+380671234567",
        purpose: "Консультація",
        test: true,
      });
      card.text = card.text.replace("📍 Сайт → форма «Запис на прийом»", "📍 Команда /test");
      await tg("sendMessage", {
        chat_id: m.chat.id,
        text: card.text,
        parse_mode: "HTML",
        reply_markup: card.reply_markup,
        link_preview_options: { is_disabled: true },
      });
      break;
    }
  }
}
