// JWT implementation using Web Crypto API (compatible with Cloudflare Workers)

export interface JWTPayload {
  userId: string;
  organizationId?: string;
  role: 'admin' | 'agency' | 'agent';
  email: string;
  exp?: number;
  iat?: number;
}

/**
 * Encode base64url
 */
function base64UrlEncode(str: string): string {
  return btoa(str)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=/g, '');
}

/**
 * Decode base64url
 */
function base64UrlDecode(str: string): string {
  str = str.replace(/-/g, '+').replace(/_/g, '/');
  while (str.length % 4) {
    str += '=';
  }
  return atob(str);
}

/**
 * Génère un token JWT pour un utilisateur (simplifié pour Workers)
 */
export async function generateToken(payload: JWTPayload, jwtSecret: string): Promise<string> {
  const header = {
    alg: 'HS256',
    typ: 'JWT',
  };
  
  const now = Math.floor(Date.now() / 1000);
  const jwtPayload = {
    ...payload,
    iat: now,
    exp: now + 7 * 24 * 60 * 60, // 7 jours
  };
  
  const encodedHeader = base64UrlEncode(JSON.stringify(header));
  const encodedPayload = base64UrlEncode(JSON.stringify(jwtPayload));
  
  const data = `${encodedHeader}.${encodedPayload}`;
  
  // Utilise Web Crypto API pour signer
  const encoder = new TextEncoder();
  const keyData = encoder.encode(jwtSecret || 'change-me-in-production');
  const key = await crypto.subtle.importKey(
    'raw',
    keyData,
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  
  const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(data));
  const encodedSignature = base64UrlEncode(
    String.fromCharCode(...new Uint8Array(signature))
  );
  
  return `${data}.${encodedSignature}`;
}

/**
 * Vérifie et décode un token JWT
 */
export async function verifyToken(token: string, jwtSecret: string): Promise<JWTPayload> {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) {
      throw new Error('Invalid token format');
    }
    
    const [encodedHeader, encodedPayload, encodedSignature] = parts;
    
    // Vérifie la signature
    const data = `${encodedHeader}.${encodedPayload}`;
    const encoder = new TextEncoder();
    const keyData = encoder.encode(jwtSecret || 'change-me-in-production');
    const key = await crypto.subtle.importKey(
      'raw',
      keyData,
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['verify']
    );
    
    const signature = Uint8Array.from(
      atob(encodedSignature.replace(/-/g, '+').replace(/_/g, '/')),
      c => c.charCodeAt(0)
    );
    
    const isValid = await crypto.subtle.verify('HMAC', key, signature, encoder.encode(data));
    
    if (!isValid) {
      throw new Error('Invalid signature');
    }
    
    // Décode le payload
    const payload = JSON.parse(base64UrlDecode(encodedPayload)) as JWTPayload;
    
    // Vérifie l'expiration
    if (payload.exp && payload.exp < Math.floor(Date.now() / 1000)) {
      throw new Error('Token expired');
    }
    
    return payload;
  } catch (error) {
    throw new Error('Invalid or expired token');
  }
}

/**
 * Extrait le token depuis les headers Authorization
 */
export function extractTokenFromHeaders(headers: Headers): string | null {
  const authHeader = headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  return authHeader.substring(7);
}

/**
 * Middleware de vérification de token pour Cloudflare Workers
 */
export async function verifyTokenMiddleware(request: Request, jwtSecret: string): Promise<JWTPayload> {
  const token = extractTokenFromHeaders(request.headers);
  
  if (!token) {
    throw new Error('Token manquant');
  }
  
  try {
    return verifyToken(token, jwtSecret);
  } catch (error) {
    throw new Error('Token invalide');
  }
}

/**
 * Vérifie si l'utilisateur a les permissions nécessaires
 */
export function hasPermission(
  userRole: 'admin' | 'agency' | 'agent',
  requiredRole: 'admin' | 'agency' | 'agent'
): boolean {
  const roleHierarchy = { admin: 3, agency: 2, agent: 1 };
  return roleHierarchy[userRole] >= roleHierarchy[requiredRole];
}

