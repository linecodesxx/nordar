import type { APIRoute } from "astro";
import { Redis } from "@upstash/redis";
import https from "https";

import { sendTelegram } from "../../lib/telegram";

export const prerender = false;

export const config = {
  regions: ["iad1"],
};

const redis = new Redis({
  url: import.meta.env.UPSTASH_REDIS_REST_URL,
  token: import.meta.env.UPSTASH_REDIS_REST_TOKEN,
});

const BOT_TOKEN = import.meta.env.TELEGRAM_BOT_TOKEN;
const CHAT_ID = import.meta.env.TELEGRAM_CHAT_ID;

const agent = new https.Agent({
  keepAlive: true,
});

export const POST: APIRoute = async ({ request, clientAddress }) => {
  try {
    const ip = clientAddress || "unknown";
    const key = `key:${ip}`;

    const requests = await redis.incr(key);
    if (requests === 1) await redis.expire(key, 60);
    if (requests > 5) {
      return new Response(JSON.stringify({ error: "Слишком много запросов" }), { status: 429 });
    }

    const data = await request.json();
    const { name, email, phone, telegram, comment } = data;

    if (!name || !email || !comment) {
      return new Response(JSON.stringify({ error: "Заполните обязательные поля" }), { status: 400 });
    }

    const text = `
                  <b>Новая заявка</b>
                  <b>Имя:</b> ${name}
                  <b>Email:</b> ${email}
                  ${phone ? `<b>Телефон:</b> ${phone}` : ""}
                  ${telegram ? `<b>Telegram:</b> ${telegram}` : ""}
                  <b>Комментарий:</b> ${comment}
                `;

    // ✅ ЖДЁМ выполнение (важно)
    await sendTelegram(text, BOT_TOKEN, agent, CHAT_ID);

    return new Response(JSON.stringify({ success: true, message: "Сообщение получено" }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("API error:", err);

    return new Response(JSON.stringify({ error: "Ошибка сервера" }), {
      status: 500,
    });
  }
};