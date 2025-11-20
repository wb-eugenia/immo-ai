// Service Instagram Messaging API (via Facebook Graph API)

const INSTAGRAM_API_URL = 'https://graph.facebook.com/v18.0';

export interface InstagramMessage {
  recipient: {
    id: string;
  };
  message: {
    text: string;
  };
}

export interface InstagramWebhookEntry {
  id: string;
  time: number;
  messaging: Array<{
    sender: {
      id: string;
    };
    recipient: {
      id: string;
    };
    timestamp: number;
    message?: {
      mid: string;
      text: string;
    };
  }>;
}

/**
 * Envoie un message via Instagram Messaging API
 */
export async function sendInstagramMessage(
  pageId: string,
  accessToken: string,
  recipientId: string,
  text: string
): Promise<void> {
  try {
    const message: InstagramMessage = {
      recipient: {
        id: recipientId,
      },
      message: {
        text: text,
      },
    };
    
    const response = await fetch(
      `${INSTAGRAM_API_URL}/${pageId}/messages`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(message),
      }
    );
    
    if (!response.ok) {
      const error = await response.json() as { error?: { message?: string } };
      throw new Error(`Instagram API error: ${error.error?.message || 'Unknown error'}`);
    }
  } catch (error) {
    console.error('Error sending Instagram message:', error);
    throw error;
  }
}

/**
 * Parse un message Instagram depuis le webhook
 */
export function parseInstagramWebhook(body: { entry: InstagramWebhookEntry[] }): {
  userId: string;
  message: string;
} | null {
  if (!body.entry || body.entry.length === 0) {
    return null;
  }
  
  const entry = body.entry[0];
  const messaging = entry.messaging?.[0];
  
  if (!messaging || !messaging.message || !messaging.message.text) {
    return null;
  }
  
  return {
    userId: messaging.sender.id,
    message: messaging.message.text,
  };
}

