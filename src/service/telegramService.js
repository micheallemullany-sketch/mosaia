// src/services/telegramService.js

// Hard‑coded credentials (you can swap these any time here)
const BOT_TOKEN = "7684450550:AAGdeyJCaBfEtn8czids8FAx6ABa-lK06rk";
const CHAT_ID  = "-4664060447";

const API_BASE = `https://api.telegram.org/bot${BOT_TOKEN}`;

async function _post(method, payload) {
  const res = await fetch(`${API_BASE}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Telegram ${method} failed: ${text}`);
  }
  return res.json();
}

export function sendMessage({ text, parseMode = "HTML", replyMarkup }) {
  return _post("sendMessage", {
    chat_id: CHAT_ID,
    text,
    parse_mode: parseMode,
    ...(replyMarkup && { reply_markup: replyMarkup }),
  });
}

export function getUpdates(offset) {
  return fetch(`${API_BASE}/getUpdates?offset=${offset}`)
    .then(res => {
      if (!res.ok) throw new Error(`getUpdates failed: ${res.statusText}`);
      return res.json();
    });
}
