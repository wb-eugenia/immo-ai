# 🚀 Déploiement Rapide sur Cloudflare Pages

## Étapes rapides (5 minutes)

### 1. Installer les dépendances

```bash
npm install
```

⚠️ **Note** : Si vous rencontrez des erreurs de dépendances, utilisez :
```bash
npm install --legacy-peer-deps
```

Cela installera `@cloudflare/next-on-pages` et Next.js 15 nécessaires pour Cloudflare Pages.

### 2. Déployer votre Worker backend (si pas déjà fait)

```bash
npm run deploy
```

Notez l'URL de votre Worker (ex: `immo-ai-saas-prod.your-subdomain.workers.dev`)

### 3. Créer le projet sur Cloudflare Pages

#### Option A : Via l'interface web (recommandé)

1. Allez sur [dash.cloudflare.com](https://dash.cloudflare.com/)
2. Cliquez sur **"Pages"** dans le menu
3. Cliquez sur **"Créer un projet"** > **"Connect to Git"**
4. Connectez votre repository (GitHub, GitLab, etc.)
5. Sélectionnez votre repository `Immo_AI`

**Configuration du build :**
- **Framework preset** : `Next.js`
- **Build command** : `npm run build && npm run build:pages`
- **Build output directory** : `.vercel/output/static`
- **Root directory** : `/`

**Variables d'environnement :**
- `NEXT_PUBLIC_API_URL` = `https://votre-worker.your-subdomain.workers.dev` (remplacez par votre URL de Worker)
- `NODE_VERSION` = `18`

6. Cliquez sur **"Enregistrer et déployer"**

#### Option B : Via Wrangler CLI

```bash
# Se connecter
npx wrangler login

# Créer le projet
npx wrangler pages project create immo-ai

# Build et déployer
npm run build
npm run build:pages
npx wrangler pages deploy .vercel/output/static --project-name=immo-ai
```

### 4. Obtenir votre URL

Une fois le déploiement terminé, vous obtiendrez :
```
https://immo-ai.pages.dev
```

### 5. Mettre à jour Meta Developer

1. Allez sur [developers.facebook.com](https://developers.facebook.com/)
2. Sélectionnez votre application
3. **Configuration** > **Paramètres de base**
4. **URL de la politique de confidentialité** :
   ```
   https://immo-ai.pages.dev/privacy
   ```
   (Remplacez par votre URL réelle)

## ✅ C'est tout !

Votre application est maintenant accessible publiquement avec :
- ✅ Nom de domaine gratuit (`*.pages.dev`)
- ✅ HTTPS automatique
- ✅ CDN global
- ✅ Déploiements automatiques via Git

## 🔧 Commandes utiles

```bash
# Build local pour tester
npm run build
npm run build:pages

# Prévisualiser localement
npm run preview:pages

# Déployer manuellement
npm run deploy:pages
```

## 📚 Documentation complète

Pour plus de détails, consultez [DEPLOY_CLOUDFLARE_PAGES.md](./DEPLOY_CLOUDFLARE_PAGES.md)

