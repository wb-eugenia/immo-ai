// Utilitaires pour le hachage de mots de passe
// Utilise Web Crypto API pour compatibilité Cloudflare Workers

/**
 * Hash un mot de passe avec PBKDF2
 */
export async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const passwordData = encoder.encode(password);
  
  // Génère un salt aléatoire
  const salt = crypto.getRandomValues(new Uint8Array(16));
  
  // Importe la clé pour PBKDF2
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    passwordData,
    'PBKDF2',
    false,
    ['deriveBits']
  );
  
  // Dérive la clé
  const key = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: salt,
      iterations: 100000,
      hash: 'SHA-256',
    },
    keyMaterial,
    256
  );
  
  // Combine salt et hash
  const hashArray = Array.from(new Uint8Array(key));
  const saltArray = Array.from(salt);
  
  const combined = new Uint8Array(saltArray.length + hashArray.length);
  combined.set(saltArray, 0);
  combined.set(hashArray, saltArray.length);
  
  // Retourne en base64
  return btoa(String.fromCharCode(...combined));
}

/**
 * Vérifie un mot de passe contre un hash
 */
export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  try {
    const combined = Uint8Array.from(atob(hash), c => c.charCodeAt(0));
    const salt = combined.slice(0, 16);
    const storedHash = combined.slice(16);
    
    const encoder = new TextEncoder();
    const passwordData = encoder.encode(password);
    
    const keyMaterial = await crypto.subtle.importKey(
      'raw',
      passwordData,
      'PBKDF2',
      false,
      ['deriveBits']
    );
    
    const key = await crypto.subtle.deriveBits(
      {
        name: 'PBKDF2',
        salt: salt,
        iterations: 100000,
        hash: 'SHA-256',
      },
      keyMaterial,
      256
    );
    
    const computedHash = new Uint8Array(key);
    
    // Compare les hashs de manière sécurisée
    if (computedHash.length !== storedHash.length) {
      return false;
    }
    
    let isEqual = true;
    for (let i = 0; i < computedHash.length; i++) {
      if (computedHash[i] !== storedHash[i]) {
        isEqual = false;
      }
    }
    
    return isEqual;
  } catch (error) {
    return false;
  }
}

