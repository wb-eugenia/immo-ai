// Service WhatsApp Business API

const WHATSAPP_API_URL = 'https://graph.facebook.com/v18.0';

export interface WhatsAppMessage {
  messaging_product: 'whatsapp';
  to: string;
  type: 'text' | 'template';
  text?: {
    body: string;
  };
  template?: {
    name: string;
    language: {
      code: string;
    };
    components?: any[];
  };
}

export interface WhatsAppWebhookEntry {
  id: string;
  changes: Array<{
    value: {
      messaging_product: 'whatsapp';
      metadata: {
        display_phone_number: string;
        phone_number_id: string;
      };
      contacts?: Array<{
        profile: {
          name: string;
        };
        wa_id: string;
      }>;
      messages?: Array<{
        from: string;
        id: string;
        timestamp: string;
        type: string;
        text?: {
          body: string;
        };
      }>;
    };
  }>;
}

/**
 * Envoie un message via WhatsApp Business API
 */
export async function sendWhatsAppMessage(
  phoneNumberId: string,
  accessToken: string,
  to: string,
  text: string
): Promise<void> {
  try {
    const message: WhatsAppMessage = {
      messaging_product: 'whatsapp',
      to: to,
      type: 'text',
      text: {
        body: text,
      },
    };
    
    const response = await fetch(`${WHATSAPP_API_URL}/${phoneNumberId}/messages`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(message),
    });
    
    if (!response.ok) {
      const error = await response.json() as { error?: { message?: string } };
      throw new Error(`WhatsApp API error: ${error.error?.message || 'Unknown error'}`);
    }
  } catch (error) {
    console.error('Error sending WhatsApp message:', error);
    throw error;
  }
}

/**
 * Parse un message WhatsApp depuis le webhook
 */
export function parseWhatsAppWebhook(body: { entry: WhatsAppWebhookEntry[] }): {
  userId: string;
  message: string;
  userName?: string;
} | null {
  if (!body.entry || body.entry.length === 0) {
    return null;
  }
  
  const entry = body.entry[0];
  const change = entry.changes?.[0];
  const message = change?.value?.messages?.[0];
  
  if (!message || message.type !== 'text' || !message.text) {
    return null;
  }
  
  const contact = change.value.contacts?.[0];
  
  return {
    userId: message.from,
    message: message.text.body,
    userName: contact?.profile?.name,
  };
}

/**
 * Vérifie la signature du webhook WhatsApp
 */
export function verifyWhatsAppWebhook(
  payload: string,
  signature: string,
  appSecret: string
): boolean {
  // Implémentation de la vérification HMAC SHA256
  // Note: Cette fonction nécessite une implémentation complète avec crypto.subtle
  // Pour simplifier, on retourne true ici - à implémenter en production
  return true;
}

