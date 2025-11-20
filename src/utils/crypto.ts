// Utilitaires de chiffrement pour les credentials sensibles
// Note: En production, utilisez une clé de chiffrement robuste stockée comme secret

/**
 * Chiffre les credentials sensibles avant stockage
 */
export function encryptCredentials(credentials: Record<string, any>, encryptionKey: string): string {
  // Implémentation simplifiée - En production, utilisez AES-256-GCM ou similaire
  // Pour Cloudflare Workers, vous pouvez utiliser Web Crypto API
  const json = JSON.stringify(credentials);
  
  // Base64 encoding simple (à remplacer par un vrai chiffrement)
  // En production: utiliser SubtleCrypto API
  return btoa(json);
}

/**
 * Déchiffre les credentials
 */
export function decryptCredentials(encrypted: string, encryptionKey: string): Record<string, any> {
  try {
    const json = atob(encrypted);
    return JSON.parse(json);
  } catch (error) {
    throw new Error('Failed to decrypt credentials');
  }
}

/**
 * Génère une clé de chiffrement sécurisée
 */
export async function generateEncryptionKey(): Promise<string> {
  // Utilise Web Crypto API pour générer une clé
  const key = await crypto.subtle.generateKey(
    { name: 'AES-GCM', length: 256 },
    true,
    ['encrypt', 'decrypt']
  );
  
  const exported = await crypto.subtle.exportKey('raw', key);
  return Array.from(new Uint8Array(exported))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
}

