#!/usr/bin/env node
// One-time setup of the INTENSE reception bot: webhook, command menu, profile texts.
//
//   npm run bot:setup -- https://intense-site-silk.vercel.app
//
// Reads TELEGRAM_BOT_TOKEN and TELEGRAM_WEBHOOK_SECRET from .env.local
// (the same values as in Vercel → Settings → Environment Variables).

const site = (process.argv[2] ?? "").replace(/\/+$/, "");
const { TELEGRAM_BOT_TOKEN: token, TELEGRAM_WEBHOOK_SECRET: secret } = process.env;

if (!/^https:\/\//.test(site) || !token || !secret) {
  console.error(
    "Usage: npm run bot:setup -- https://<your-site>\n" +
      "Needs TELEGRAM_BOT_TOKEN and TELEGRAM_WEBHOOK_SECRET in .env.local",
  );
  process.exit(1);
}

async function tg(method, params = {}) {
  const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
  });
  const data = await res.json();
  if (!data.ok) throw new Error(`${method}: ${data.description}`);
  return data.result;
}

const me = await tg("getMe");
console.log(`🤖 @${me.username}`);

await tg("setWebhook", {
  url: `${site}/api/telegram`,
  secret_token: secret,
  allowed_updates: ["message", "callback_query"],
  drop_pending_updates: true,
});
console.log(`✅ webhook → ${site}/api/telegram`);

const commands = [
  { command: "test", description: "Надіслати тестову заявку" },
  { command: "id", description: "Показати ID цього чату" },
  { command: "help", description: "Як працює бот рецепції" },
];
await tg("setMyCommands", { commands });
await tg("setMyCommands", { commands, scope: { type: "all_group_chats" } });
console.log("✅ command menu");

await tg("setMyShortDescription", {
  short_description: "Заявки з сайту INTENSE Dental Clinic — одразу в чат рецепції.",
});
await tg("setMyDescription", {
  description:
    "🦷 Бот рецепції INTENSE Dental Clinic, Ужгород.\n\n" +
    "Приносить у чат адміністраторів заявки на запис і «Передзвонимо за 30 секунд» з сайту. " +
    "Під кожною заявкою — кнопки статусу: беру в роботу, записали, не дозвонились.",
});
console.log("✅ profile texts");

const info = await tg("getWebhookInfo");
console.log(`\nWebhook: ${info.url}\nPending: ${info.pending_update_count}${info.last_error_message ? `\nLast error: ${info.last_error_message}` : ""}`);
