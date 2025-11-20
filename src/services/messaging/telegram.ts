// Service Telegram Bot API

const TELEGRAM_API_URL = 'https://api.telegram.org/bot';

export interface TelegramMessage {
  message_id: number;
  from: {
    id: number;
    is_bot: boolean;
    first_name: string;
    last_name?: string;
    username?: string;
  };
  chat: {
    id: number;
    type: string;
  };
  date: number;
  text?: string;
}

export interface TelegramWebhookUpdate {
  update_id: number;
  message?: TelegramMessage;
  edited_message?: TelegramMessage;
}

/**
 * Envoie un message via Telegram
 */
export async function sendTelegramMessage(
  botToken: string,
  chatId: number,
  text: string
): Promise<void> {
  try {
    const response = await fetch(`${TELEGRAM_API_URL}${botToken}/sendMessage`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: text,
        parse_mode: 'HTML',
      }),
    });
    
    if (!response.ok) {
      const error = await response.json() as { description?: string; error?: { message?: string } };
      throw new Error(`Telegram API error: ${error.description || error.error?.message || 'Unknown error'}`);
    }
  } catch (error) {
    console.error('Error sending Telegram message:', error);
    throw error;
  }
}

/**
 * Configure le webhook Telegram
 */
export async function setTelegramWebhook(
  botToken: string,
  webhookUrl: string
): Promise<void> {
  try {
    const response = await fetch(`${TELEGRAM_API_URL}${botToken}/setWebhook`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        url: webhookUrl,
      }),
    });
    
    if (!response.ok) {
      const error = await response.json() as { description?: string; error?: { message?: string } };
      throw new Error(`Telegram webhook error: ${error.description || error.error?.message || 'Unknown error'}`);
    }
  } catch (error) {
    console.error('Error setting Telegram webhook:', error);
    throw error;
  }
}

/**
 * Parse un message Telegram depuis le webhook
 */
export function parseTelegramWebhook(body: TelegramWebhookUpdate): {
  userId: string;
  message: string;
  userName?: string;
} | null {
  const message = body.message || body.edited_message;
  
  if (!message || !message.text) {
    return null;
  }
  
  return {
    userId: message.from.id.toString(),
    message: message.text,
    userName: `${message.from.first_name} ${message.from.last_name || ''}`.trim(),
  };
}

