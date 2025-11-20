# Guide de Déploiement - Immo AI SaaS

Ce guide vous accompagne dans le déploiement complet de la plateforme Immo AI.

## Prérequis

1. **Compte Cloudflare**
   - Accès à Cloudflare Workers
   - Accès à Cloudflare D1 (base de données)

2. **Comptes API requis**
   - OpenAI (pour GPT-4)
   - Stripe (pour les paiements)
   - Google Cloud (pour Google Sheets)
   - Canaux de messagerie (Telegram, WhatsApp, etc.)

## Étape 1: Configuration Cloudflare

### 1.1 Créer la base de données D1

```bash
npm run db:create
```

Notez l'ID de la base de données retourné et mettez à jour `wrangler.toml`:

```toml
[[d1_databases]]
binding = "DB"
database_name = "immo-ai-db"
database_id = "VOTRE_DATABASE_ID"
```

### 1.2 Appliquer les migrations

```bash
npm run db:migrate
```

### 1.3 Configurer les secrets

Configurez tous les secrets nécessaires:

```bash
# Secret JWT (générez une clé sécurisée)
wrangler secret put JWT_SECRET

# OpenAI API Key
wrangler secret put OPENAI_API_KEY

# Stripe
wrangler secret put STRIPE_SECRET_KEY
wrangler secret put STRIPE_WEBHOOK_SECRET

# Google OAuth
wrangler secret put GOOGLE_CLIENT_ID
wrangler secret put GOOGLE_CLIENT_SECRET

# Clé de chiffrement (générez une clé sécurisée)
wrangler secret put ENCRYPTION_KEY
```

## Étape 2: Configuration des APIs Externes

### 2.1 OpenAI

1. Créez un compte sur [OpenAI](https://platform.openai.com)
2. Générez une clé API
3. Configurez-la comme secret Cloudflare

### 2.2 Stripe

1. Créez un compte sur [Stripe](https://stripe.com)
2. Récupérez vos clés API (Test et Production)
3. Configurez les webhooks:
   - URL: `https://your-worker.workers.dev/api/stripe/webhook`
   - Événements: `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`
4. Configurez les secrets Cloudflare

### 2.3 Google Sheets

1. Créez un projet sur [Google Cloud Console](https://console.cloud.google.com)
2. Activez l'API Google Sheets
3. Créez des identifiants OAuth 2.0
4. Ajoutez l'URL de redirection: `https://your-worker.workers.dev/api/google-sheets/callback`
5. Configurez les secrets Cloudflare

### 2.4 Canaux de Messagerie

#### Telegram
1. Créez un bot via [@BotFather](https://t.me/botfather)
2. Récupérez le token du bot
3. Configurez le webhook: `https://api.telegram.org/bot<TOKEN>/setWebhook?url=https://your-worker.workers.dev/api/webhook/telegram`

#### WhatsApp
1. Créez une application Meta pour les développeurs
2. Configurez WhatsApp Business API
3. Récupérez le Phone Number ID et Access Token
4. Configurez le webhook dans les paramètres Meta

#### Instagram
1. Utilisez la même application Meta que WhatsApp
2. Configurez Instagram Messaging API
3. Configurez le webhook

#### Line
1. Créez un canal sur [Line Developers](https://developers.line.biz)
2. Récupérez Channel Access Token et Channel Secret
3. Configurez le webhook

#### WeChat
1. Créez un compte développeur WeChat
2. Récupérez App ID et App Secret
3. Configurez le webhook

## Étape 3: Déploiement du Worker

```bash
npm run deploy
```

Vérifiez que le déploiement est réussi et notez l'URL de votre worker.

## Étape 4: Configuration Frontend

1. Créez un fichier `.env.local`:

```env
NEXT_PUBLIC_API_URL=https://your-worker.your-subdomain.workers.dev
```

2. Lancez le frontend en développement:

```bash
npm run dev
```

3. Pour la production, déployez sur Vercel, Netlify, ou votre hébergeur préféré.

## Étape 5: Tests

1. **Test d'inscription/connexion**
   - Accédez à la page d'accueil
   - Créez un compte agence
   - Connectez-vous

2. **Test de configuration chatbot**
   - Allez dans Dashboard > Configuration Chatbot
   - Configurez votre bot
   - Sauvegardez

3. **Test d'intégration**
   - Allez dans Dashboard > Intégrations
   - Connectez un canal (ex: Telegram)
   - Envoyez un message de test

4. **Test webhook**
   - Envoyez un message via le canal configuré
   - Vérifiez qu'il apparaît dans Conversations
   - Vérifiez qu'un lead est créé si des infos sont extraites

## Étape 6: Monitoring

- Surveillez les logs Cloudflare Workers dans le dashboard
- Configurez des alertes pour les erreurs
- Surveillez l'utilisation des APIs (OpenAI, Stripe, etc.)

## Dépannage

### Erreur de base de données
- Vérifiez que les migrations sont appliquées
- Vérifiez la configuration D1 dans `wrangler.toml`

### Erreur d'authentification
- Vérifiez que `JWT_SECRET` est configuré
- Vérifiez la validité des tokens

### Erreur OpenAI
- Vérifiez que la clé API est valide
- Vérifiez les quotas et limites

### Webhooks ne fonctionnent pas
- Vérifiez que les URLs de webhook sont correctes
- Vérifiez les logs Cloudflare Workers
- Vérifiez que les credentials sont bien configurés

## Sécurité en Production

1. **Chiffrement des credentials**
   - Améliorez l'implémentation dans `src/utils/crypto.ts`
   - Utilisez AES-256-GCM avec des clés robustes

2. **Rate Limiting**
   - Ajoutez du rate limiting sur les endpoints sensibles
   - Utilisez Cloudflare Rate Limiting

3. **Validation des inputs**
   - Validez tous les inputs côté serveur
   - Utilisez Zod ou similaire pour la validation

4. **HTTPS uniquement**
   - Forcez HTTPS en production
   - Configurez HSTS

5. **Secrets**
   - Ne commitez jamais les secrets
   - Utilisez uniquement les secrets Cloudflare Workers

## Support

Pour toute question ou problème, consultez la documentation ou ouvrez une issue.

