# Guide de Développement Local

Ce guide vous accompagne pour configurer l'environnement de développement local.

## ✅ Étapes Complétées

1. ✅ `wrangler login` - Connexion à Cloudflare
2. ✅ Base de données D1 créée et configurée
3. ✅ Migrations appliquées en local

## 📋 Configuration Restante

### 1. Variables d'environnement locales

Créez un fichier `.dev.vars` à la racine du projet (copiez depuis `.dev.vars.example`) :

```bash
# Windows PowerShell
Copy-Item .dev.vars.example .dev.vars

# Linux/Mac
cp .dev.vars.example .dev.vars
```

Puis éditez `.dev.vars` et remplissez avec vos vraies valeurs :

```env
JWT_SECRET=votre-cle-jwt-securisee
OPENAI_API_KEY=sk-votre-cle-openai
STRIPE_SECRET_KEY=sk_test_votre-cle-stripe
STRIPE_WEBHOOK_SECRET=whsec_votre-secret
GOOGLE_CLIENT_ID=votre-client-id
GOOGLE_CLIENT_SECRET=votre-client-secret
ENCRYPTION_KEY=votre-cle-chiffrement
```

**⚠️ Important :** Le fichier `.dev.vars` est dans `.gitignore` et ne sera jamais commité.

### 2. Installer les dépendances

```bash
npm install
```

## 🚀 Lancer le Développement

### Option 1 : Worker seul (Backend API)

```bash
npm run dev:worker
```

Le worker sera accessible sur `http://localhost:8787`

### Option 2 : Frontend seul (Next.js)

```bash
npm run dev
```

Le frontend sera accessible sur `http://localhost:3000`

### Option 3 : Les deux en même temps (Recommandé)

```bash
npm run dev:all
```

**Note :** Si vous n'avez pas `concurrently` installé, installez-le :
```bash
npm install --save-dev concurrently
```

## 🗄️ Gestion de la Base de Données Locale

### Voir les tables

```bash
wrangler d1 execute immo-ai-db --local --command "SELECT name FROM sqlite_master WHERE type='table';"
```

### Exécuter une requête SQL

```bash
wrangler d1 execute immo-ai-db --local --command "SELECT * FROM users LIMIT 5;"
```

### Réinitialiser la base de données locale

```bash
# Supprimer le dossier local
Remove-Item -Recurse -Force .wrangler\state\v3\d1

# Réappliquer les migrations
wrangler d1 migrations apply immo-ai-db --local
```

### Créer des données de test

Vous pouvez créer un script de seed (exemple dans `scripts/seed.js`) :

```bash
npm run db:seed
```

## 🔧 Commandes Utiles

### Base de données

```bash
# Lister les migrations
wrangler d1 migrations list immo-ai-db --local

# Appliquer les migrations
npm run db:migrate

# Exécuter une requête
npm run db:execute
```

### Worker

```bash
# Démarrer en mode dev
npm run dev:worker

# Déployer en production
npm run deploy
```

### Frontend

```bash
# Démarrer Next.js
npm run dev

# Build pour production
npm run build

# Démarrer en production
npm start
```

## 🧪 Tester l'API Localement

Une fois le worker démarré (`npm run dev:worker`), testez avec :

```bash
# Inscription
curl -X POST http://localhost:8787/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123","firstName":"Test","lastName":"User","role":"agency"}'

# Connexion
curl -X POST http://localhost:8787/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'
```

## 📝 Notes Importantes

1. **Base de données locale** : Les données sont stockées dans `.wrangler/state/v3/d1/`
2. **Variables d'environnement** : Utilisez `.dev.vars` pour le développement local
3. **Hot Reload** : Le worker et Next.js supportent le hot reload automatique
4. **Ports** : 
   - Worker : `8787` (par défaut)
   - Next.js : `3000` (par défaut)

## 🐛 Dépannage

### Erreur "Database not found"
```bash
# Vérifiez que la DB existe
wrangler d1 list

# Si elle n'existe pas, créez-la
npm run db:create
```

### Erreur "Migration failed"
```bash
# Vérifiez le fichier de migration
cat migrations/0001_initial_schema.sql

# Réappliquez les migrations
npm run db:migrate
```

### Variables d'environnement non chargées
- Vérifiez que `.dev.vars` existe à la racine
- Vérifiez que les noms des variables correspondent exactement
- Redémarrez le worker après modification de `.dev.vars`

## 🔄 Workflow de Développement

1. **Modifier le code** dans `src/`
2. **Le worker se recharge automatiquement** (hot reload)
3. **Tester** via curl, Postman, ou le frontend
4. **Vérifier les logs** dans le terminal où tourne `wrangler dev`

## 📚 Ressources

- [Documentation Wrangler](https://developers.cloudflare.com/workers/wrangler/)
- [Documentation D1](https://developers.cloudflare.com/d1/)
- [Documentation Next.js](https://nextjs.org/docs)

