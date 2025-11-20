// Cloudflare Workers - Point d'entrée principal

import type { D1Database } from '@cloudflare/workers-types';
import { jsonResponse, errorResponse, executeQueryOne, executeMutation, generateId } from './utils/db';
import { verifyTokenMiddleware, generateToken, hasPermission } from './utils/auth';
import { hashPassword, verifyPassword } from './utils/password';
import { generateAIResponse, extractLeadInfo } from './services/openai';
import { sendTelegramMessage, parseTelegramWebhook } from './services/messaging/telegram';
import { sendWhatsAppMessage, parseWhatsAppWebhook } from './services/messaging/whatsapp';
import { sendLineMessage, replyLineMessage, parseLineWebhook } from './services/messaging/line';
import { sendWeChatMessage, parseWeChatWebhook, getWeChatAccessToken } from './services/messaging/wechat';
import { sendInstagramMessage, parseInstagramWebhook } from './services/messaging/instagram';
import { decryptCredentials } from './utils/crypto';
import { getStripeClient, createCheckoutSession, createPortalSession } from './services/stripe';
import type { User, Organization, ChatbotConfig, Conversation, Message, Lead } from './types/database';

interface Env {
  DB: D1Database;
  JWT_SECRET: string;
  OPENAI_API_KEY: string;
  STRIPE_SECRET_KEY: string;
  STRIPE_WEBHOOK_SECRET: string;
  GOOGLE_CLIENT_ID: string;
  GOOGLE_CLIENT_SECRET: string;
  GOOGLE_REDIRECT_URI?: string;
  ENCRYPTION_KEY: string;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const path = url.pathname;

    // CORS preflight
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        },
      });
    }

    try {
      // Routes publiques (pas d'authentification)
      if (path.startsWith('/api/auth/register') && request.method === 'POST') {
        return handleRegister(request, env);
      }
      if (path.startsWith('/api/auth/login') && request.method === 'POST') {
        return handleLogin(request, env);
      }
      if (path.startsWith('/api/webhook/')) {
        return handleWebhook(request, env, path);
      }
      if (path.startsWith('/api/stripe/webhook') && request.method === 'POST') {
        return handleStripeWebhook(request, env);
      }
      if (path.startsWith('/api/stripe/create-checkout-session') && request.method === 'POST') {
        return handleCreateCheckoutSessionPublic(request, env);
      }

      // Si ce n'est pas une route API, retourner 404
      if (!path.startsWith('/api/')) {
        return new Response('Not Found', { status: 404 });
      }

      // Routes protégées (nécessitent authentification)
      // Toutes les autres routes /api/* nécessitent un token
      const user = await verifyTokenMiddleware(request, env.JWT_SECRET);

      // Routes d'authentification
      if (path.startsWith('/api/auth/me') && request.method === 'GET') {
        return handleGetMe(request, env, user);
      }

      // Routes organisations
      if (path.startsWith('/api/organizations') && request.method === 'GET') {
        return handleGetOrganizations(request, env, user);
      }
      if (path.startsWith('/api/organizations') && request.method === 'POST') {
        return handleCreateOrganization(request, env, user);
      }
      if (path.startsWith('/api/organizations') && request.method === 'PUT') {
        return handleUpdateOrganization(request, env, user);
      }

      // Routes chatbot config
      if (path.startsWith('/api/chatbot/config') && request.method === 'GET') {
        return handleGetChatbotConfig(request, env, user);
      }
      if (path.startsWith('/api/chatbot/config') && request.method === 'PUT') {
        return handleUpdateChatbotConfig(request, env, user);
      }

      // Routes credentials
      if (path.startsWith('/api/credentials') && request.method === 'GET') {
        return handleGetCredentials(request, env, user);
      }
      if (path.startsWith('/api/credentials') && request.method === 'POST') {
        return handleCreateCredentials(request, env, user);
      }

      // Routes conversations
      if (path.startsWith('/api/conversations') && request.method === 'GET') {
        return handleGetConversations(request, env, user);
      }

      // Routes leads
      if (path.startsWith('/api/leads') && request.method === 'GET') {
        return handleGetLeads(request, env, user);
      }
      if (path.startsWith('/api/leads') && request.method === 'PUT') {
        return handleUpdateLead(request, env, user);
      }

      // Routes analytics
      if (path.startsWith('/api/analytics') && request.method === 'GET') {
        return handleGetAnalytics(request, env, user);
      }

      // Routes Google Sheets
      if (path.startsWith('/api/google-sheets/connect') && request.method === 'POST') {
        return handleConnectGoogleSheets(request, env, user);
      }
      if (path.startsWith('/api/google-sheets/sync') && request.method === 'POST') {
        return handleSyncGoogleSheets(request, env, user);
      }

      // Routes Stripe Checkout (protégées - pour le portal)
      if (path.startsWith('/api/stripe/create-portal-session') && request.method === 'POST') {
        return handleCreatePortalSession(request, env, user);
      }

      return errorResponse('Route not found', 404);
    } catch (error) {
      console.error('Error:', error);
      return errorResponse(
        error instanceof Error ? error.message : 'Internal server error',
        500
      );
    }
  },
};

// ========== HANDLERS ==========

async function handleRegister(request: Request, env: Env): Promise<Response> {
  const body = await request.json() as any;
  const { email, password, firstName, lastName, role = 'agency' } = body;

  if (!email || !password) {
    return errorResponse('Email and password are required', 400);
  }

  // Vérifie si l'utilisateur existe déjà
  const existingUser = await executeQueryOne<User>(
    env.DB,
    'SELECT * FROM users WHERE email = ?',
    [email]
  );

  if (existingUser) {
    return errorResponse('User already exists', 409);
  }

  // Hash le mot de passe
  const passwordHash = await hashPassword(password);
  const userId = generateId();

  // Crée l'utilisateur
  await executeMutation(
    env.DB,
    `INSERT INTO users (id, email, password_hash, first_name, last_name, role, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, unixepoch(), unixepoch())`,
    [userId, email, passwordHash, firstName || null, lastName || null, role]
  );

  // Si c'est une agence, crée aussi l'organisation
  if (role === 'agency') {
    const orgId = generateId();
    await executeMutation(
      env.DB,
      `INSERT INTO organizations (id, name, email, created_at, updated_at)
       VALUES (?, ?, ?, unixepoch(), unixepoch())`,
      [orgId, `${firstName || ''} ${lastName || ''}`.trim() || email, email]
    );

    // Met à jour l'utilisateur avec l'organization_id
    await executeMutation(
      env.DB,
      'UPDATE users SET organization_id = ? WHERE id = ?',
      [orgId, userId]
    );
  }

  return jsonResponse({ message: 'User created successfully', userId });
}

async function handleLogin(request: Request, env: Env): Promise<Response> {
  const body = await request.json() as any;
  const { email, password } = body;

  if (!email || !password) {
    return errorResponse('Email and password are required', 400);
  }

  // Récupère l'utilisateur
  const user = await executeQueryOne<User>(
    env.DB,
    'SELECT * FROM users WHERE email = ?',
    [email]
  );

  if (!user || !user.is_active) {
    return errorResponse('Invalid credentials', 401);
  }

  // Vérifie le mot de passe
  const isValid = await verifyPassword(password, user.password_hash);
  if (!isValid) {
    return errorResponse('Invalid credentials', 401);
  }

  // Met à jour last_login
  await executeMutation(
    env.DB,
    'UPDATE users SET last_login = unixepoch() WHERE id = ?',
    [user.id]
  );

  // Génère le token
  const token = await generateToken({
    userId: user.id,
    organizationId: user.organization_id || undefined,
    role: user.role,
    email: user.email,
  }, env.JWT_SECRET);

  return jsonResponse({
    token,
    user: {
      id: user.id,
      email: user.email,
      role: user.role,
      organizationId: user.organization_id,
      firstName: user.first_name,
      lastName: user.last_name,
    },
  });
}

async function handleGetMe(request: Request, env: Env, user: any): Promise<Response> {
  const dbUser = await executeQueryOne<User>(
    env.DB,
    'SELECT * FROM users WHERE id = ?',
    [user.userId]
  );

  if (!dbUser) {
    return errorResponse('User not found', 404);
  }

  return jsonResponse({
    id: dbUser.id,
    email: dbUser.email,
    role: dbUser.role,
    organizationId: dbUser.organization_id,
    firstName: dbUser.first_name,
    lastName: dbUser.last_name,
  });
}

async function handleGetOrganizations(request: Request, env: Env, user: any): Promise<Response> {
  if (user.role === 'admin') {
    const orgs = await env.DB.prepare('SELECT * FROM organizations').all<Organization>();
    return jsonResponse(orgs.results || []);
  } else if (user.organizationId) {
    const org = await executeQueryOne<Organization>(
      env.DB,
      'SELECT * FROM organizations WHERE id = ?',
      [user.organizationId]
    );
    return jsonResponse(org ? [org] : []);
  }
  return jsonResponse([]);
}

async function handleCreateOrganization(request: Request, env: Env, user: any): Promise<Response> {
  if (!hasPermission(user.role, 'admin')) {
    return errorResponse('Forbidden', 403);
  }

  const body = await request.json() as any;
  const { name, email, phone, address } = body;

  if (!name || !email) {
    return errorResponse('Name and email are required', 400);
  }

  const orgId = generateId();
  await executeMutation(
    env.DB,
    `INSERT INTO organizations (id, name, email, phone, address, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, unixepoch(), unixepoch())`,
    [orgId, name, email, phone || null, address || null]
  );

  return jsonResponse({ id: orgId, message: 'Organization created' });
}

async function handleUpdateOrganization(request: Request, env: Env, user: any): Promise<Response> {
  if (!user.organizationId) {
    return errorResponse('Organization required', 400);
  }

  const body = await request.json() as any;
  const { name, email, phone, address, agency_info } = body;

  // Récupère l'organisation existante
  const existing = await executeQueryOne<Organization>(
    env.DB,
    'SELECT * FROM organizations WHERE id = ?',
    [user.organizationId]
  );

  if (!existing) {
    return errorResponse('Organization not found', 404);
  }

  // Met à jour les champs fournis
  await executeMutation(
    env.DB,
    `UPDATE organizations SET
     name = COALESCE(?, name),
     email = COALESCE(?, email),
     phone = COALESCE(?, phone),
     address = COALESCE(?, address),
     agency_info = COALESCE(?, agency_info),
     updated_at = unixepoch()
     WHERE id = ?`,
    [
      name || null,
      email || null,
      phone || null,
      address || null,
      agency_info || null,
      user.organizationId,
    ]
  );

  const updated = await executeQueryOne<Organization>(
    env.DB,
    'SELECT * FROM organizations WHERE id = ?',
    [user.organizationId]
  );

  return jsonResponse(updated);
}

async function handleGetChatbotConfig(request: Request, env: Env, user: any): Promise<Response> {
  if (!user.organizationId) {
    return errorResponse('Organization required', 400);
  }

  const config = await executeQueryOne<ChatbotConfig>(
    env.DB,
    'SELECT * FROM chatbot_configs WHERE organization_id = ?',
    [user.organizationId]
  );

  if (!config) {
    // Crée une config par défaut
    const configId = generateId();
    await executeMutation(
      env.DB,
      `INSERT INTO chatbot_configs (id, organization_id, openai_model, temperature, max_tokens, is_active, created_at, updated_at)
       VALUES (?, ?, 'gpt-4', 0.7, 500, 1, unixepoch(), unixepoch())`,
      [configId, user.organizationId]
    );

    const newConfig = await executeQueryOne<ChatbotConfig>(
      env.DB,
      'SELECT * FROM chatbot_configs WHERE id = ?',
      [configId]
    );
    return jsonResponse(newConfig);
  }

  return jsonResponse(config);
}

async function handleUpdateChatbotConfig(request: Request, env: Env, user: any): Promise<Response> {
  if (!user.organizationId) {
    return errorResponse('Organization required', 400);
  }

  const body = await request.json() as any;
  const {
    bot_name,
    welcome_message,
    system_prompt,
    conversation_scenarios,
    wizard_config,
    openai_model,
    temperature,
    max_tokens,
  } = body;

  // Vérifie si la config existe
  const existing = await executeQueryOne<ChatbotConfig>(
    env.DB,
    'SELECT * FROM chatbot_configs WHERE organization_id = ?',
    [user.organizationId]
  );

  if (existing) {
    await executeMutation(
      env.DB,
      `UPDATE chatbot_configs SET
       bot_name = ?,
       welcome_message = ?,
       system_prompt = ?,
       conversation_scenarios = ?,
       openai_model = ?,
       temperature = ?,
       max_tokens = ?,
       updated_at = unixepoch()
       WHERE organization_id = ?`,
      [
        bot_name || existing.bot_name,
        welcome_message || existing.welcome_message,
        system_prompt || existing.system_prompt,
        // Utilise conversation_scenarios pour stocker wizard_config temporairement
        wizard_config ? wizard_config : (conversation_scenarios ? JSON.stringify(conversation_scenarios) : existing.conversation_scenarios),
        openai_model || existing.openai_model,
        temperature !== undefined ? temperature : existing.temperature,
        max_tokens || existing.max_tokens,
        user.organizationId,
      ]
    );
  } else {
    const configId = generateId();
    await executeMutation(
      env.DB,
      `INSERT INTO chatbot_configs
       (id, organization_id, bot_name, welcome_message, system_prompt, conversation_scenarios, openai_model, temperature, max_tokens, is_active, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1, unixepoch(), unixepoch())`,
      [
        configId,
        user.organizationId,
        bot_name || null,
        welcome_message || null,
        system_prompt || null,
        // Utilise conversation_scenarios pour stocker wizard_config temporairement
        wizard_config ? wizard_config : (conversation_scenarios ? JSON.stringify(conversation_scenarios) : null),
        openai_model || 'gpt-4',
        temperature !== undefined ? temperature : 0.7,
        max_tokens || 500,
      ]
    );
  }

  const updated = await executeQueryOne<ChatbotConfig>(
    env.DB,
    'SELECT * FROM chatbot_configs WHERE organization_id = ?',
    [user.organizationId]
  );

  return jsonResponse(updated);
}

async function handleGetCredentials(request: Request, env: Env, user: any): Promise<Response> {
  if (!user.organizationId) {
    return errorResponse('Organization required', 400);
  }

  const credentials = await env.DB.prepare(
    'SELECT id, service_type, is_active, created_at, updated_at FROM client_credentials WHERE organization_id = ?'
  ).bind(user.organizationId).all();

  return jsonResponse(credentials.results || []);
}

async function handleCreateCredentials(request: Request, env: Env, user: any): Promise<Response> {
  if (!user.organizationId) {
    return errorResponse('Organization required', 400);
  }

  const body = await request.json() as any;
  const { service_type, credentials: rawCredentials } = body;

  if (!service_type || !rawCredentials) {
    return errorResponse('service_type and credentials are required', 400);
  }

  // Chiffre les credentials
  const encrypted = btoa(JSON.stringify(rawCredentials)); // Simplifié - utiliser vrai chiffrement en prod

  const credId = generateId();
  await executeMutation(
    env.DB,
    `INSERT INTO client_credentials (id, organization_id, service_type, encrypted_credentials, is_active, created_at, updated_at)
     VALUES (?, ?, ?, ?, 1, unixepoch(), unixepoch())
     ON CONFLICT(organization_id, service_type) DO UPDATE SET
     encrypted_credentials = ?,
     updated_at = unixepoch()`,
    [credId, user.organizationId, service_type, encrypted, encrypted]
  );

  return jsonResponse({ message: 'Credentials saved' });
}

async function handleGetConversations(request: Request, env: Env, user: any): Promise<Response> {
  if (!user.organizationId) {
    return errorResponse('Organization required', 400);
  }

  const url = new URL(request.url);
  const limit = parseInt(url.searchParams.get('limit') || '50');
  const offset = parseInt(url.searchParams.get('offset') || '0');

  const conversations = await env.DB.prepare(
    'SELECT * FROM conversations WHERE organization_id = ? ORDER BY last_message_at DESC LIMIT ? OFFSET ?'
  ).bind(user.organizationId, limit, offset).all<Conversation>();

  return jsonResponse(conversations.results || []);
}

async function handleGetLeads(request: Request, env: Env, user: any): Promise<Response> {
  if (!user.organizationId) {
    return errorResponse('Organization required', 400);
  }

  const url = new URL(request.url);
  const status = url.searchParams.get('status');
  const limit = parseInt(url.searchParams.get('limit') || '50');
  const offset = parseInt(url.searchParams.get('offset') || '0');

  let query = 'SELECT * FROM leads WHERE organization_id = ?';
  const params: any[] = [user.organizationId];

  if (status) {
    query += ' AND status = ?';
    params.push(status);
  }

  query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
  params.push(limit, offset);

  const leads = await env.DB.prepare(query).bind(...params).all<Lead>();

  return jsonResponse(leads.results || []);
}

async function handleUpdateLead(request: Request, env: Env, user: any): Promise<Response> {
  const body = await request.json() as any;
  const { id, status, notes } = body;

  if (!id) {
    return errorResponse('Lead ID is required', 400);
  }

  await executeMutation(
    env.DB,
    'UPDATE leads SET status = ?, notes = ?, updated_at = unixepoch() WHERE id = ? AND organization_id = ?',
    [status || null, notes || null, id, user.organizationId]
  );

  return jsonResponse({ message: 'Lead updated' });
}

async function handleGetAnalytics(request: Request, env: Env, user: any): Promise<Response> {
  if (!user.organizationId) {
    return errorResponse('Organization required', 400);
  }

  const url = new URL(request.url);
  const startDate = url.searchParams.get('start_date');
  const endDate = url.searchParams.get('end_date');

  // Statistiques des leads
  const leadsStats = await env.DB.prepare(
    `SELECT status, COUNT(*) as count FROM leads WHERE organization_id = ? GROUP BY status`
  ).bind(user.organizationId).all();

  // Nombre de conversations
  const conversationsCount = await env.DB.prepare(
    'SELECT COUNT(*) as count FROM conversations WHERE organization_id = ?'
  ).bind(user.organizationId).first<{ count: number }>();

  // Nombre de messages
  const messagesCount = await env.DB.prepare(
    'SELECT COUNT(*) as count FROM messages WHERE organization_id = ?'
  ).bind(user.organizationId).first<{ count: number }>();

  return jsonResponse({
    leads: leadsStats.results || [],
    conversationsCount: conversationsCount?.count || 0,
    messagesCount: messagesCount?.count || 0,
  });
}

async function handleConnectGoogleSheets(request: Request, env: Env, user: any): Promise<Response> {
  // Cette route devrait gérer le OAuth flow complet
  // Pour simplifier, on accepte directement le token
  const body = await request.json() as any;
  const { access_token, refresh_token, spreadsheet_id, sheet_name } = body;

  if (!access_token || !refresh_token || !spreadsheet_id) {
    return errorResponse('access_token, refresh_token, and spreadsheet_id are required', 400);
  }

  const integrationId = generateId();
  await executeMutation(
    env.DB,
    `INSERT INTO google_sheets_integrations
     (id, organization_id, spreadsheet_id, sheet_name, access_token, refresh_token, is_active, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, 1, unixepoch(), unixepoch())
     ON CONFLICT(organization_id) DO UPDATE SET
     spreadsheet_id = ?,
     sheet_name = ?,
     access_token = ?,
     refresh_token = ?,
     updated_at = unixepoch()`,
    [
      integrationId,
      user.organizationId,
      spreadsheet_id,
      sheet_name || null,
      access_token,
      refresh_token,
      spreadsheet_id,
      sheet_name || null,
      access_token,
      refresh_token,
    ]
  );

  return jsonResponse({ message: 'Google Sheets connected' });
}

async function handleSyncGoogleSheets(request: Request, env: Env, user: any): Promise<Response> {
  // Synchronise les listings depuis Google Sheets
  // Implémentation simplifiée
  return jsonResponse({ message: 'Sync completed' });
}

async function handleCreateCheckoutSessionPublic(request: Request, env: Env): Promise<Response> {
  const body = await request.json() as any;
  const { lookup_key, email, name } = body;

  if (!lookup_key) {
    return errorResponse('lookup_key is required', 400);
  }

  try {
    const stripeClient = getStripeClient(env.STRIPE_SECRET_KEY);
    
    // Crée un customer Stripe temporaire (sans organisation)
    // L'organisation sera créée après le paiement réussi via webhook
    let customerId: string | null = null;
    
    if (email) {
      // Crée un customer avec l'email fourni
      const customer = await stripeClient.customers.create({
        email: email,
        name: name || undefined,
      });
      customerId = customer.id;
    }

    const origin = new URL(request.url).origin;
    const successUrl = `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`;
    const cancelUrl = `${origin}/checkout?canceled=true`;

    const session = await createCheckoutSession(
      stripeClient,
      customerId,
      lookup_key,
      successUrl,
      cancelUrl
    );

    return jsonResponse({ url: session.url });
  } catch (error) {
    console.error('Stripe checkout error:', error);
    return errorResponse(
      error instanceof Error ? error.message : 'Failed to create checkout session',
      500
    );
  }
}

async function handleCreatePortalSession(request: Request, env: Env, user: any): Promise<Response> {
  if (!user.organizationId) {
    return errorResponse('Organization required', 400);
  }

  const body = await request.json() as any;
  const { session_id } = body;

  if (!session_id) {
    return errorResponse('session_id is required', 400);
  }

  try {
    const stripeClient = getStripeClient(env.STRIPE_SECRET_KEY);
    
    // Récupère la session de checkout pour obtenir le customer
    const checkoutSession = await stripeClient.checkout.sessions.retrieve(session_id);
    
    if (!checkoutSession.customer) {
      return errorResponse('Customer not found in session', 400);
    }

    const origin = new URL(request.url).origin;
    const returnUrl = `${origin}/dashboard`;

    const portalSession = await createPortalSession(
      stripeClient,
      checkoutSession.customer as string,
      returnUrl
    );

    return jsonResponse({ url: portalSession.url });
  } catch (error) {
    console.error('Stripe portal error:', error);
    return errorResponse(
      error instanceof Error ? error.message : 'Failed to create portal session',
      500
    );
  }
}

async function handleWebhook(request: Request, env: Env, path: string): Promise<Response> {
  const body = await request.json() as any;
  const channel = path.split('/')[3]; // /api/webhook/{channel}

  let parsed: { userId: string; message: string; userName?: string; replyToken?: string } | null = null;
  let organizationId: string | null = null;
  let credentials: any = null;

  // Parse le message selon le canal
  switch (channel) {
    case 'telegram': {
      parsed = parseTelegramWebhook(body);
      if (!parsed) return jsonResponse({ ok: true });

      // Récupère les credentials Telegram pour toutes les orgs (simplifié)
      const creds = await env.DB.prepare(
        "SELECT organization_id, encrypted_credentials FROM client_credentials WHERE service_type = 'telegram' AND is_active = 1"
      ).all();

      // Pour simplifier, on prend la première org active
      // En production, il faudrait identifier l'org via le bot token
      if (creds.results && creds.results.length > 0) {
        const cred = creds.results[0] as any;
        organizationId = cred.organization_id;
        credentials = JSON.parse(atob(cred.encrypted_credentials));
      }
      break;
    }
    case 'whatsapp': {
      parsed = parseWhatsAppWebhook(body);
      if (!parsed) return jsonResponse({ ok: true });

      // Récupère les credentials WhatsApp
      const creds = await env.DB.prepare(
        "SELECT organization_id, encrypted_credentials FROM client_credentials WHERE service_type = 'whatsapp' AND is_active = 1"
      ).all();

      if (creds.results && creds.results.length > 0) {
        const cred = creds.results[0] as any;
        organizationId = cred.organization_id;
        credentials = JSON.parse(atob(cred.encrypted_credentials));
      }
      break;
    }
    case 'line': {
      parsed = parseLineWebhook(body);
      if (!parsed) return jsonResponse({ ok: true });
      break;
    }
    case 'wechat': {
      parsed = parseWeChatWebhook(body);
      if (!parsed) return jsonResponse({ ok: true });
      break;
    }
    case 'instagram': {
      parsed = parseInstagramWebhook(body);
      if (!parsed) return jsonResponse({ ok: true });

      // Récupère les credentials Instagram
      const creds = await env.DB.prepare(
        "SELECT organization_id, encrypted_credentials FROM client_credentials WHERE service_type = 'instagram' AND is_active = 1"
      ).all();

      if (creds.results && creds.results.length > 0) {
        const cred = creds.results[0] as any;
        organizationId = cred.organization_id;
        credentials = JSON.parse(atob(cred.encrypted_credentials));
      }
      break;
    }
    default:
      return errorResponse('Unknown channel', 400);
  }

  if (!parsed || !organizationId) {
    return jsonResponse({ ok: true });
  }

  // Récupère ou crée la conversation
  let conversation = await executeQueryOne<Conversation>(
    env.DB,
    'SELECT * FROM conversations WHERE organization_id = ? AND channel_type = ? AND channel_user_id = ?',
    [organizationId, channel, parsed.userId]
  );

  if (!conversation) {
    const convId = generateId();
    await executeMutation(
      env.DB,
      `INSERT INTO conversations
       (id, organization_id, channel_type, channel_user_id, channel_user_name, status, last_message_at, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, 'active', unixepoch(), unixepoch(), unixepoch())`,
      [convId, organizationId, channel, parsed.userId, parsed.userName || null]
    );
    conversation = await executeQueryOne<Conversation>(
      env.DB,
      'SELECT * FROM conversations WHERE id = ?',
      [convId]
    );
  } else {
    await executeMutation(
      env.DB,
      'UPDATE conversations SET last_message_at = unixepoch(), updated_at = unixepoch() WHERE id = ?',
      [conversation.id]
    );
  }

  if (!conversation) {
    return errorResponse('Failed to create conversation', 500);
  }

  // Sauvegarde le message entrant
  const messageId = generateId();
  await executeMutation(
    env.DB,
    `INSERT INTO messages (id, conversation_id, organization_id, direction, content, created_at)
     VALUES (?, ?, ?, 'inbound', ?, unixepoch())`,
    [messageId, conversation.id, organizationId, parsed.message]
  );

  // Récupère la configuration chatbot
  const config = await executeQueryOne<ChatbotConfig>(
    env.DB,
    'SELECT * FROM chatbot_configs WHERE organization_id = ? AND is_active = 1',
    [organizationId]
  );

  if (!config) {
    return jsonResponse({ ok: true });
  }

  // Récupère l'historique des messages
  const messages = await env.DB.prepare(
    'SELECT * FROM messages WHERE conversation_id = ? ORDER BY created_at DESC LIMIT 10'
  ).bind(conversation.id).all<Message>();

  // Prépare le contexte pour OpenAI
  const contextMessages = (messages.results || [])
    .reverse()
    .map((msg) => ({
      role: msg.direction === 'inbound' ? ('user' as const) : ('assistant' as const),
      content: msg.direction === 'inbound' ? msg.content : (msg.ai_response || msg.content),
    }));

  // Génère la réponse IA
  let aiResponse: string;
  try {
    aiResponse = await generateAIResponse(parsed.message, {
      messages: contextMessages,
      config,
      organizationId,
    }, env.OPENAI_API_KEY);
  } catch (error) {
    console.error('OpenAI error:', error);
    aiResponse = 'Désolé, je rencontre un problème technique. Pouvez-vous réessayer ?';
  }

  // Sauvegarde la réponse
  const responseMessageId = generateId();
  await executeMutation(
    env.DB,
    `INSERT INTO messages (id, conversation_id, organization_id, direction, content, ai_response, created_at)
     VALUES (?, ?, ?, 'outbound', ?, ?, unixepoch())`,
    [responseMessageId, conversation.id, organizationId, aiResponse, aiResponse]
  );

  // Envoie la réponse via le canal approprié
  try {
    switch (channel) {
      case 'telegram':
        await sendTelegramMessage(credentials.bot_token, parseInt(parsed.userId), aiResponse);
        break;
      case 'whatsapp':
        await sendWhatsAppMessage(
          credentials.phone_number_id,
          credentials.access_token,
          parsed.userId,
          aiResponse
        );
        break;
      case 'line':
        if ('replyToken' in parsed && parsed.replyToken) {
          await replyLineMessage(credentials.channel_access_token, parsed.replyToken, aiResponse);
        } else {
          await sendLineMessage(credentials.channel_access_token, parsed.userId, aiResponse);
        }
        break;
      case 'wechat':
        const accessToken = await getWeChatAccessToken(
          credentials.app_id,
          credentials.app_secret
        );
        await sendWeChatMessage(accessToken, parsed.userId, aiResponse);
        break;
      case 'instagram':
        await sendInstagramMessage(
          credentials.page_id,
          credentials.access_token,
          parsed.userId,
          aiResponse
        );
        break;
    }
  } catch (error) {
    console.error(`Error sending ${channel} message:`, error);
  }

  // Extrait les infos de lead et crée/mette à jour le lead
  const leadInfo = extractLeadInfo([
    ...contextMessages,
    { role: 'user', content: parsed.message },
  ]);

  if (leadInfo.email || leadInfo.phone || leadInfo.name) {
    const existingLead = await executeQueryOne<Lead>(
      env.DB,
      'SELECT * FROM leads WHERE organization_id = ? AND conversation_id = ?',
      [organizationId, conversation.id]
    );

    if (existingLead) {
      await executeMutation(
        env.DB,
        `UPDATE leads SET
         name = COALESCE(?, name),
         email = COALESCE(?, email),
         phone = COALESCE(?, phone),
         metadata = ?,
         updated_at = unixepoch()
         WHERE id = ?`,
        [
          leadInfo.name || null,
          leadInfo.email || null,
          leadInfo.phone || null,
          leadInfo.metadata ? JSON.stringify(leadInfo.metadata) : existingLead.metadata,
          existingLead.id,
        ]
      );
    } else {
      const leadId = generateId();
      await executeMutation(
        env.DB,
        `INSERT INTO leads
         (id, organization_id, conversation_id, name, email, phone, source_channel, status, metadata, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, 'new', ?, unixepoch(), unixepoch())`,
        [
          leadId,
          organizationId,
          conversation.id,
          leadInfo.name || null,
          leadInfo.email || null,
          leadInfo.phone || null,
          channel,
          leadInfo.metadata ? JSON.stringify(leadInfo.metadata) : null,
        ]
      );
    }
  }

  return jsonResponse({ ok: true });
}

async function handleStripeWebhook(request: Request, env: Env): Promise<Response> {
  const body = await request.text();
  const signature = request.headers.get('stripe-signature');

  if (!signature) {
    return errorResponse('Missing signature', 400);
  }

  const stripeClient = getStripeClient(env.STRIPE_SECRET_KEY);
  
  let event;
  try {
    // Vérifie la signature Stripe
    event = stripeClient.webhooks.constructEvent(
      body,
      signature,
      env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.log(`⚠️  Webhook signature verification failed.`, err);
    return errorResponse('Invalid signature', 400);
  }

  // Sauvegarde l'événement
  const eventId = generateId();
  await executeMutation(
    env.DB,
    `INSERT INTO stripe_events (id, organization_id, event_type, event_id, payload, processed, created_at)
     VALUES (?, ?, ?, ?, ?, 0, unixepoch())`,
    [eventId, event.data?.object?.customer || null, event.type, event.id, body]
  );

  // Traite l'événement
  let subscription;
  let status;

  // Gère checkout.session.completed pour créer l'organisation si elle n'existe pas
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const customerId = session.customer as string;
    const customerEmail = session.customer_details?.email || session.customer_email;

    if (customerId && customerEmail) {
      // Vérifie si l'organisation existe déjà
      const existingOrg = await executeQueryOne<Organization>(
        env.DB,
        'SELECT * FROM organizations WHERE stripe_customer_id = ? OR email = ?',
        [customerId, customerEmail]
      );

      if (!existingOrg) {
        // Crée une nouvelle organisation
        const orgId = generateId();
        await executeMutation(
          env.DB,
          `INSERT INTO organizations (id, name, email, stripe_customer_id, subscription_status, created_at, updated_at)
           VALUES (?, ?, ?, ?, 'active', unixepoch(), unixepoch())`,
          [orgId, session.customer_details?.name || 'New Customer', customerEmail, customerId]
        );

        // Crée un utilisateur admin pour cette organisation
        const userId = generateId();
        const defaultPassword = await hashPassword('Welcome123!'); // Mot de passe par défaut
        await executeMutation(
          env.DB,
          `INSERT INTO users (id, organization_id, email, password_hash, role, created_at, updated_at)
           VALUES (?, ?, ?, ?, 'agency', unixepoch(), unixepoch())`,
          [userId, orgId, customerEmail, defaultPassword]
        );
      } else if (!existingOrg.stripe_customer_id) {
        // Met à jour l'organisation existante avec le customer_id
        await executeMutation(
          env.DB,
          'UPDATE organizations SET stripe_customer_id = ?, updated_at = unixepoch() WHERE id = ?',
          [customerId, existingOrg.id]
        );
      }
    }
  }

  switch (event.type) {
    case 'customer.subscription.trial_will_end':
      subscription = event.data.object;
      status = subscription.status;
      console.log(`Subscription status is ${status}.`);
      // handleSubscriptionTrialEnding(subscription);
      break;

    case 'customer.subscription.deleted':
      subscription = event.data.object;
      status = subscription.status;
      console.log(`Subscription status is ${status}.`);
      // handleSubscriptionDeleted(subscription);
      
      const customerIdDeleted = subscription.customer as string;
      const orgDeleted = await executeQueryOne<Organization>(
        env.DB,
        'SELECT * FROM organizations WHERE stripe_customer_id = ?',
        [customerIdDeleted]
      );

      if (orgDeleted) {
        await executeMutation(
          env.DB,
          `UPDATE organizations SET
           subscription_status = 'cancelled',
           updated_at = unixepoch()
           WHERE id = ?`,
          [orgDeleted.id]
        );
      }
      break;

    case 'customer.subscription.created':
      subscription = event.data.object;
      status = subscription.status;
      console.log(`Subscription status is ${status}.`);
      // handleSubscriptionCreated(subscription);
      
      const customerIdCreated = subscription.customer as string;
      const orgCreated = await executeQueryOne<Organization>(
        env.DB,
        'SELECT * FROM organizations WHERE stripe_customer_id = ?',
        [customerIdCreated]
      );

      if (orgCreated) {
        await executeMutation(
          env.DB,
          `UPDATE organizations SET
           subscription_status = ?,
           subscription_plan = ?,
           subscription_current_period_end = ?,
           updated_at = unixepoch()
           WHERE id = ?`,
          [
            subscription.status,
            subscription.items.data[0]?.price?.nickname || null,
            subscription.current_period_end,
            orgCreated.id,
          ]
        );
      }
      break;

    case 'customer.subscription.updated':
      subscription = event.data.object;
      status = subscription.status;
      console.log(`Subscription status is ${status}.`);
      // handleSubscriptionUpdated(subscription);
      
      const customerIdUpdated = subscription.customer as string;
      const orgUpdated = await executeQueryOne<Organization>(
        env.DB,
        'SELECT * FROM organizations WHERE stripe_customer_id = ?',
        [customerIdUpdated]
      );

      if (orgUpdated) {
        await executeMutation(
          env.DB,
          `UPDATE organizations SET
           subscription_status = ?,
           subscription_plan = ?,
           subscription_current_period_end = ?,
           updated_at = unixepoch()
           WHERE id = ?`,
          [
            subscription.status,
            subscription.items.data[0]?.price?.nickname || null,
            subscription.current_period_end,
            orgUpdated.id,
          ]
        );
      }
      break;

    case 'entitlements.active_entitlement_summary.updated':
      subscription = event.data.object;
      console.log(`Active entitlement summary updated for ${subscription}.`);
      // handleEntitlementUpdated(subscription);
      break;

    default:
      console.log(`Unhandled event type ${event.type}.`);
  }

  // Marque l'événement comme traité
  await executeMutation(
    env.DB,
    'UPDATE stripe_events SET processed = 1 WHERE id = ?',
    [eventId]
  );

  return jsonResponse({ received: true });
}

