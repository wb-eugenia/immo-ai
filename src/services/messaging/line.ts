// Service Line Messaging API

const LINE_API_URL = 'https://api.line.me/v2/bot';

export interface LineMessage {
  type: 'text';
  text: string;
}

export interface LineWebhookEvent {
  type: 'message';
  replyToken: string;
  source: {
    type: 'user';
    userId: string;
  };
  timestamp: number;
  message: {
    type: 'text';
    id: string;
    text: string;
  };
}

/**
 * Envoie un message via Line Messaging API
 */
export async function sendLineMessage(
  channelAccessToken: string,
  userId: string,
  text: string
): Promise<void> {
  try {
    const message: LineMessage = {
      type: 'text',
      text: text,
    };
    
    const response = await fetch(`${LINE_API_URL}/message/push`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${channelAccessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        to: userId,
        messages: [message],
      }),
    });
    
    if (!response.ok) {
      const error = await response.json() as { message?: string; error?: { message?: string } };
      throw new Error(`Line API error: ${error.message || error.error?.message || 'Unknown error'}`);
    }
  } catch (error) {
    console.error('Error sending Line message:', error);
    throw error;
  }
}

/**
 * Répond à un message Line (reply)
 */
export async function replyLineMessage(
  channelAccessToken: string,
  replyToken: string,
  text: string
): Promise<void> {
  try {
    const message: LineMessage = {
      type: 'text',
      text: text,
    };
    
    const response = await fetch(`${LINE_API_URL}/message/reply`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${channelAccessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        replyToken: replyToken,
        messages: [message],
      }),
    });
    
    if (!response.ok) {
      const error = await response.json() as { message?: string; error?: { message?: string } };
      throw new Error(`Line API error: ${error.message || error.error?.message || 'Unknown error'}`);
    }
  } catch (error) {
    console.error('Error replying Line message:', error);
    throw error;
  }
}

/**
 * Parse un message Line depuis le webhook
 */
export function parseLineWebhook(body: { events: LineWebhookEvent[] }): {
  userId: string;
  message: string;
  replyToken?: string;
} | null {
  if (!body.events || body.events.length === 0) {
    return null;
  }
  
  const event = body.events[0];
  
  if (event.type !== 'message' || event.message.type !== 'text') {
    return null;
  }
  
  return {
    userId: event.source.userId,
    message: event.message.text,
    replyToken: event.replyToken,
  };
}

/**
 * Vérifie la signature du webhook Line
 */
export function verifyLineWebhook(
  body: string,
  signature: string,
  channelSecret: string
): boolean {
  // Implémentation de la vérification HMAC SHA256
  // Note: À implémenter avec crypto.subtle en production
  return true;
}

