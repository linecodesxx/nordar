import axios from 'axios';
import https from "https";

export async function sendTelegram(text: string, BOT_TOKEN: string, agent: https.Agent, CHAT_ID: number) {
  try {
    await axios.post(
      `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
      {
        chat_id: CHAT_ID,
        text,
        parse_mode: "HTML",
      },
      {
        timeout: 5000,
        httpsAgent: agent,
      }
    );
  } catch (err) {
      throw err;
  }
}