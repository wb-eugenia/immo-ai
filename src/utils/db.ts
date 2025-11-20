// Utilitaires pour interagir avec D1 Database

import type { D1Database, D1Result } from '@cloudflare/workers-types';

/**
 * Génère un ID unique
 */
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Exécute une requête SQL avec gestion d'erreurs
 */
export async function executeQuery<T = any>(
  db: D1Database,
  query: string,
  params: any[] = []
): Promise<D1Result<T>> {
  try {
    const result = await db.prepare(query).bind(...params).all<T>();
    return result;
  } catch (error) {
    console.error('Database query error:', error);
    throw new Error(`Database error: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

/**
 * Exécute une requête SQL qui retourne une seule ligne
 */
export async function executeQueryOne<T = any>(
  db: D1Database,
  query: string,
  params: any[] = []
): Promise<T | null> {
  try {
    const result = await db.prepare(query).bind(...params).first<T>();
    return result || null;
  } catch (error) {
    console.error('Database query error:', error);
    throw new Error(`Database error: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

/**
 * Exécute une requête SQL d'insertion/mise à jour
 */
export async function executeMutation(
  db: D1Database,
  query: string,
  params: any[] = []
): Promise<D1Result> {
  try {
    const result = await db.prepare(query).bind(...params).run();
    return result;
  } catch (error) {
    console.error('Database mutation error:', error);
    throw new Error(`Database error: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

/**
 * Formate une réponse JSON standardisée
 */
export function jsonResponse(data: any, status: number = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  });
}

/**
 * Gère les erreurs et retourne une réponse JSON
 */
export function errorResponse(message: string, status: number = 400): Response {
  return jsonResponse({ error: message }, status);
}
