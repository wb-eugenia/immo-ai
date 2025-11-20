// Service WeChat API

const WECHAT_API_URL = 'https://api.weixin.qq.com/cgi-bin';

export interface WeChatMessage {
  touser: string;
  msgtype: 'text';
  text: {
    content: string;
  };
}

/**
 * Obtient un access token WeChat
 */
export async function getWeChatAccessToken(
  appId: string,
  appSecret: string
): Promise<string> {
  try {
    const response = await fetch(
      `${WECHAT_API_URL}/token?grant_type=client_credential&appid=${appId}&secret=${appSecret}`
    );
    
    if (!response.ok) {
      throw new Error('Failed to get WeChat access token');
    }
    
    const data = await response.json() as any;
    
    if (data.errcode) {
      throw new Error(`WeChat API error: ${data.errmsg}`);
    }
    
    return data.access_token;
  } catch (error) {
    console.error('Error getting WeChat access token:', error);
    throw error;
  }
}

/**
 * Envoie un message via WeChat
 */
export async function sendWeChatMessage(
  accessToken: string,
  openId: string,
  text: string
): Promise<void> {
  try {
    const message: WeChatMessage = {
      touser: openId,
      msgtype: 'text',
      text: {
        content: text,
      },
    };
    
    const response = await fetch(
      `${WECHAT_API_URL}/message/custom/send?access_token=${accessToken}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(message),
      }
    );
    
    if (!response.ok) {
      throw new Error('Failed to send WeChat message');
    }
    
    const data = await response.json() as any;
    
    if (data.errcode && data.errcode !== 0) {
      throw new Error(`WeChat API error: ${data.errmsg}`);
    }
  } catch (error) {
    console.error('Error sending WeChat message:', error);
    throw error;
  }
}

/**
 * Parse un message WeChat depuis le webhook
 */
export function parseWeChatWebhook(body: any): {
  userId: string;
  message: string;
} | null {
  if (body.MsgType !== 'text' || !body.Content) {
    return null;
  }
  
  return {
    userId: body.FromUserName,
    message: body.Content,
  };
}

