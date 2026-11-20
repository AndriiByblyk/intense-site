// Thin Telegram Bot API client for the reception bot. Server-only.

export type Entity = {
  type: string;
  offset: number;
  length: number;
  url?: string;
  user?: unknown;
  language?: string;
  custom_emoji_id?: string;
};

export type InlineButton = { text: string; callback_data: string };
export type Keyboard = { inline_keyboard: InlineButton[][] };

export type TgUser = { id: number; first_name: string; last_name?: string; username?: string };
export type TgChat = { id: number; type: string; title?: string; first_name?: string };
export type TgMessage = {
  message_id: number;
  chat: TgChat;
  from?: TgUser;
  text?: string;
  entities?: Entity[];
};
export type TgUpdate = {
  update_id: number;
  message?: TgMessage;
  callback_query?: { id: string; from: TgUser; message?: TgMessage; data?: string };
};

export function botConfig() {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chats = (process.env.TELEGRAM_CHAT_ID ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const secret = process.env.TELEGRAM_WEBHOOK_SECRET?.trim();
  return { token, chats, secret };
}

export async function tg<T = unknown>(method: string, params: Record<string, unknown>): Promise<T> {
  const { token } = botConfig();
  if (!token) throw new Error("TELEGRAM_BOT_TOKEN is not set");
  const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
    cache: "no-store",
  });
  const data = (await res.json().catch(() => null)) as { ok: boolean; result?: T; description?: string } | null;
  if (!data?.ok) throw new Error(`Telegram ${method}: ${data?.description ?? res.status}`);
  return data.result as T;
}

export const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const personName = (u: TgUser) =>
  [u.first_name, u.last_name].filter(Boolean).join(" ") || (u.username ? `@${u.username}` : `id${u.id}`);
