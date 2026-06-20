import { TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID } from '@/constants'

interface TelegramMessage {
  name: string
  email: string
  subject: string
  message: string
}

export async function sendTelegramMessage(data: TelegramMessage): Promise<boolean> {
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
    await new Promise((resolve) => setTimeout(resolve, 1000))
    return true
  }

  const text = [
    `📬 *New Contact Message*`,
    ``,
    `*Name:* ${data.name}`,
    `*Email:* ${data.email}`,
    `*Subject:* ${data.subject}`,
    `*Message:* ${data.message}`,
  ].join('\n')

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          text,
          parse_mode: 'Markdown',
        }),
      },
    )

    return response.ok
  } catch {
    return false
  }
}
