# Immo AI - Plateforme SaaS Chatbot IA Immobilier

Plateforme SaaS complète pour créer et gérer des chatbots IA pour agences immobilières avec support multi-client (multi-tenant), intégrations multi-canaux, et gestion automatisée des abonnements.

## 🚀 Fonctionnalités

### Core
- ✅ Authentification JWT multi-tenant avec rôles (admin, agence, agent)
- ✅ Gestion des organisations et utilisateurs
- ✅ Configuration dynamique des chatbots par client
- ✅ Traitement intelligent des conversations via OpenAI (GPT-4)
- ✅ Stockage sécurisé des credentials par client

### Intégrations Messagerie
- ✅ Telegram Bot API
- ✅ WhatsApp Business API
- ✅ Instagram Messaging API
- ✅ Line Messaging API
- ✅ WeChat API

### Gestion & Analytics
- ✅ Dashboard analytics avec statistiques leads/conversations
- ✅ Gestion des leads avec statuts (new, contacted, qualified, converted, lost)
- ✅ Historique des conversations
- ✅ Extraction automatique d'informations depuis les conversations

### Paiements
- ✅ Intégration Stripe pour abonnements
- ✅ Webhooks Stripe pour gestion automatique des abonnements
- ✅ Plans d'abonnement (Basic, Pro, Enterprise)

### Intégrations Externes
- ✅ Google Sheets OAuth et synchronisation
- ✅ Stockage sécurisé des tokens OAuth

## 🏗️ Architecture

### Backend
- **Cloudflare Workers** - Runtime serverless
- **Cloudflare D1** - Base de données SQLite distribuée
- **TypeScript** - Typage statique

### Frontend
- **Next.js 14** - Framework React avec App Router
- **Tailwind CSS** - Styling
- **TypeScript** - Typage statique

### Services Externes
- OpenAI API (GPT-4)
- Stripe API
- Google Sheets API
- APIs de messagerie (Telegram, WhatsApp, Instagram, Line, WeChat)

## 📦 Installation

### Prérequis
- Node.js 18+
- Compte Cloudflare avec Workers et D1 activés
- Comptes API pour les services externes

### Setup

1. **Cloner et installer les dépendances**
```bash
npm install
```

2. **Créer la base de données D1**
```bash
npm run db:create
```

3. **Appliquer les migrations**
```bash
npm run db:migrate
```

4. **Configurer les secrets Cloudflare Workers**
```bash
wrangler secret put JWT_SECRET
wrangler secret put OPENAI_API_KEY
wrangler secret put STRIPE_SECRET_KEY
wrangler secret put STRIPE_WEBHOOK_SECRET
wrangler secret put GOOGLE_CLIENT_ID
wrangler secret put GOOGLE_CLIENT_SECRET
wrangler secret put ENCRYPTION_KEY
```

5. **Configurer les variables d'environnement frontend**
Créer un fichier `.env.local`:
```
NEXT_PUBLIC_API_URL=https://your-worker.your-subdomain.workers.dev
```

6. **Déployer le worker**
```bash
npm run deploy
```

7. **Lancer le frontend en développement**
```bash
npm run dev
```

## 📁 Structure du Projet

```
.
├── migrations/              # Migrations SQL pour D1
│   └── 0001_initial_schema.sql
├── src/
│   ├── app/                # Next.js App Router
│   │   ├── dashboard/      # Pages dashboard
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/         # Composants React
│   │   └── auth/
│   ├── services/           # Services externes
│   │   ├── messaging/      # Services messagerie
│   │   ├── openai.ts
│   │   ├── stripe.ts
│   │   └── google-sheets.ts
│   ├── types/              # Types TypeScript
│   │   └── database.ts
│   ├── utils/              # Utilitaires
│   │   ├── auth.ts
│   │   ├── password.ts
│   │   ├── crypto.ts
│   │   └── db.ts
│   └── worker.ts           # Cloudflare Worker principal
├── package.json
├── wrangler.toml           # Configuration Cloudflare Workers
├── tsconfig.json
└── README.md
```

## 🔐 Sécurité

- **JWT** pour l'authentification avec expiration
- **PBKDF2** pour le hachage des mots de passe
- **Chiffrement** des credentials sensibles (à améliorer en production)
- **Isolation multi-tenant** au niveau base de données
- **Validation** des inputs côté serveur

## 📡 APIs Disponibles

### Authentification
- `POST /api/auth/register` - Inscription
- `POST /api/auth/login` - Connexion
- `GET /api/auth/me` - Informations utilisateur

### Organisations
- `GET /api/organizations` - Liste des organisations
- `POST /api/organizations` - Créer une organisation

### Chatbot
- `GET /api/chatbot/config` - Récupérer la configuration
- `PUT /api/chatbot/config` - Mettre à jour la configuration

### Credentials
- `GET /api/credentials` - Liste des credentials
- `POST /api/credentials` - Sauvegarder des credentials

### Conversations & Leads
- `GET /api/conversations` - Liste des conversations
- `GET /api/leads` - Liste des leads
- `PUT /api/leads` - Mettre à jour un lead

### Analytics
- `GET /api/analytics` - Statistiques

### Webhooks
- `POST /api/webhook/telegram` - Webhook Telegram
- `POST /api/webhook/whatsapp` - Webhook WhatsApp
- `POST /api/webhook/instagram` - Webhook Instagram
- `POST /api/webhook/line` - Webhook Line
- `POST /api/webhook/wechat` - Webhook WeChat
- `POST /api/stripe/webhook` - Webhook Stripe

## 🚧 Améliorations Futures

- [ ] Interface de gestion des scénarios conversationnels
- [ ] Export des leads en CSV/Excel
- [ ] Notifications email pour nouveaux leads
- [ ] Chat en temps réel dans le dashboard
- [ ] Tests unitaires et d'intégration
- [ ] Monitoring et logging avancés
- [ ] Rate limiting et protection DDoS
- [ ] Chiffrement AES-256-GCM pour les credentials
- [ ] Support de plusieurs langues
- [ ] Templates de réponses prédéfinies

## 📝 Licence

Ce projet est un exemple de plateforme SaaS. Adaptez-le selon vos besoins.

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou une pull request.

