# Exemples d'utilisation de l'API

Ce document contient des exemples d'utilisation de l'API Immo AI.

## Authentification

### Inscription

```bash
curl -X POST https://your-worker.workers.dev/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "agence@example.com",
    "password": "securepassword123",
    "firstName": "Jean",
    "lastName": "Dupont",
    "role": "agency"
  }'
```

### Connexion

```bash
curl -X POST https://your-worker.workers.dev/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "agence@example.com",
    "password": "securepassword123"
  }'
```

Réponse:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "1234567890-abc123",
    "email": "agence@example.com",
    "role": "agency",
    "organizationId": "org-123"
  }
}
```

## Configuration Chatbot

### Récupérer la configuration

```bash
curl -X GET https://your-worker.workers.dev/api/chatbot/config \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Mettre à jour la configuration

```bash
curl -X PUT https://your-worker.workers.dev/api/chatbot/config \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "bot_name": "Mon Assistant Immobilier",
    "welcome_message": "Bonjour ! Je suis votre assistant immobilier. Comment puis-je vous aider ?",
    "system_prompt": "Tu es un assistant spécialisé dans l'immobilier. Sois professionnel et courtois.",
    "openai_model": "gpt-4",
    "temperature": 0.7,
    "max_tokens": 500
  }'
```

## Intégrations

### Sauvegarder des credentials Telegram

```bash
curl -X POST https://your-worker.workers.dev/api/credentials \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "service_type": "telegram",
    "credentials": {
      "bot_token": "123456:ABC-DEF1234ghIkl-zyx57W2v1u123ew11"
    }
  }'
```

### Sauvegarder des credentials WhatsApp

```bash
curl -X POST https://your-worker.workers.dev/api/credentials \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "service_type": "whatsapp",
    "credentials": {
      "phone_number_id": "123456789012345",
      "access_token": "EAAxxxxxxxxxxxxx"
    }
  }'
```

### Connecter Google Sheets

```bash
curl -X POST https://your-worker.workers.dev/api/google-sheets/connect \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "access_token": "ya29.xxxxx",
    "refresh_token": "1//xxxxx",
    "spreadsheet_id": "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms",
    "sheet_name": "Leads"
  }'
```

## Conversations et Leads

### Récupérer les conversations

```bash
curl -X GET "https://your-worker.workers.dev/api/conversations?limit=50&offset=0" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Récupérer les leads

```bash
# Tous les leads
curl -X GET https://your-worker.workers.dev/api/leads \
  -H "Authorization: Bearer YOUR_TOKEN"

# Leads par statut
curl -X GET "https://your-worker.workers.dev/api/leads?status=new" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Mettre à jour un lead

```bash
curl -X PUT https://your-worker.workers.dev/api/leads \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "id": "lead-123",
    "status": "qualified",
    "notes": "Client intéressé par un appartement 3 pièces à Paris"
  }'
```

## Analytics

### Récupérer les statistiques

```bash
curl -X GET "https://your-worker.workers.dev/api/analytics?start_date=2024-01-01&end_date=2024-01-31" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

Réponse:
```json
{
  "leads": [
    { "status": "new", "count": 15 },
    { "status": "contacted", "count": 8 },
    { "status": "qualified", "count": 5 },
    { "status": "converted", "count": 2 },
    { "status": "lost", "count": 1 }
  ],
  "conversationsCount": 31,
  "messagesCount": 245
}
```

## Webhooks

### Webhook Telegram

Le webhook Telegram doit être configuré dans Telegram:

```bash
curl -X POST "https://api.telegram.org/bot<BOT_TOKEN>/setWebhook" \
  -d "url=https://your-worker.workers.dev/api/webhook/telegram"
```

Quand un message arrive, Telegram envoie une requête POST à votre webhook:

```json
{
  "update_id": 123456789,
  "message": {
    "message_id": 1,
    "from": {
      "id": 123456789,
      "is_bot": false,
      "first_name": "John",
      "last_name": "Doe"
    },
    "chat": {
      "id": 123456789,
      "type": "private"
    },
    "date": 1234567890,
    "text": "Bonjour, je cherche un appartement à Paris"
  }
}
```

### Webhook Stripe

Configurez le webhook dans le dashboard Stripe:
- URL: `https://your-worker.workers.dev/api/stripe/webhook`
- Événements: `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`

Stripe enverra des événements comme:

```json
{
  "id": "evt_1234567890",
  "type": "customer.subscription.created",
  "data": {
    "object": {
      "id": "sub_1234567890",
      "customer": "cus_1234567890",
      "status": "active",
      "items": {
        "data": [{
          "price": {
            "id": "price_1234567890",
            "nickname": "pro"
          }
        }]
      },
      "current_period_end": 1735689600
    }
  }
}
```

## Exemples JavaScript/TypeScript

### Client API TypeScript

```typescript
class ImmoAIClient {
  private baseUrl: string;
  private token: string | null = null;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  async login(email: string, password: string) {
    const response = await fetch(`${this.baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await response.json();
    this.token = data.token;
    return data;
  }

  async getChatbotConfig() {
    const response = await fetch(`${this.baseUrl}/api/chatbot/config`, {
      headers: { 'Authorization': `Bearer ${this.token}` },
    });
    return response.json();
  }

  async updateChatbotConfig(config: any) {
    const response = await fetch(`${this.baseUrl}/api/chatbot/config`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${this.token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(config),
    });
    return response.json();
  }

  async getLeads(status?: string) {
    const url = new URL(`${this.baseUrl}/api/leads`);
    if (status) url.searchParams.set('status', status);
    const response = await fetch(url.toString(), {
      headers: { 'Authorization': `Bearer ${this.token}` },
    });
    return response.json();
  }
}

// Utilisation
const client = new ImmoAIClient('https://your-worker.workers.dev');
await client.login('agence@example.com', 'password');
const leads = await client.getLeads('new');
```

## Gestion des erreurs

Toutes les erreurs retournent un format standardisé:

```json
{
  "error": "Message d'erreur descriptif"
}
```

Codes de statut HTTP:
- `200` - Succès
- `400` - Requête invalide
- `401` - Non authentifié
- `403` - Interdit
- `404` - Non trouvé
- `409` - Conflit (ex: utilisateur existe déjà)
- `500` - Erreur serveur

## Rate Limiting

En production, implémentez un rate limiting pour protéger vos endpoints. Exemple avec Cloudflare:

```typescript
// Dans worker.ts
const rateLimiter = {
  async check(ip: string): Promise<boolean> {
    // Implémentation du rate limiting
    // Utilisez Cloudflare KV ou D1 pour stocker les compteurs
    return true;
  }
};
```

